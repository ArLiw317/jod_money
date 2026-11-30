// Firebase layer: auth + Firestore with offline cache.
// Data lives at users/{uid}/{cats|wals|inst|tx}/{id}; Firestore rules allow only the owner.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,onSnapshot,setDoc,deleteDoc,writeBatch,getDocFromServer} from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';

const firebaseConfig={
  apiKey:"AIzaSyAILjsLu9Vxt36LynHIUhkx5ARRELZHt3c",
  authDomain:"jod-money-2e38e.firebaseapp.com",
  projectId:"jod-money-2e38e",
  storageBucket:"jod-money-2e38e.firebasestorage.app",
  messagingSenderId:"125489309822",
  appId:"1:125489309822:web:7e2d8f3fb32cf61738102f"
};

const app=initializeApp(firebaseConfig);
const auth=getAuth(app);
let db;
try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}
catch(e){console.warn('offline cache unavailable',e);db=initializeFirestore(app,{})}

export const COLS=['cats','wals','inst','tx'];
let uid=null,unsubs=[],onErr=()=>{};
const clean=o=>JSON.parse(JSON.stringify(o)); // Firestore rejects undefined fields
const ref=(col,id)=>doc(db,'users',uid,col,id);

export function onUser(cb){return onAuthStateChanged(auth,cb)}
export function login(email,pw){return signInWithEmailAndPassword(auth,email,pw)}
export function logout(){stop();return signOut(auth)}
export function setErrorHandler(f){onErr=f}

// Live listeners. cb(col, docs, pendingCount, fromCache)
export function listen(u,cb){
  stop();uid=u;
  for(const col of COLS){
    unsubs.push(onSnapshot(collection(db,'users',uid,col),{includeMetadataChanges:true},snap=>{
      cb(col,snap.docs.map(d=>d.data()),snap.docs.filter(d=>d.metadata.hasPendingWrites).length,snap.metadata.fromCache);
    },e=>onErr(e)));
  }
}
function stop(){unsubs.forEach(f=>f());unsubs=[]}

// Writes return immediately; Firestore queues them offline and syncs later.
export function put(col,obj){setDoc(ref(col,obj.id),clean(obj)).catch(onErr)}
export function del(col,id){deleteDoc(ref(col,id)).catch(onErr)}
export function bulk(ops){ // ops: [{op:'put'|'del',col,obj|id}]
  for(let i=0;i<ops.length;i+=400){
    const b=writeBatch(db);
    ops.slice(i,i+400).forEach(o=>o.op==='put'?b.set(ref(o.col,o.obj.id),clean(o.obj)):b.delete(ref(o.col,o.id)));
    b.commit().catch(onErr);
  }
}

// First sign-in: create default categories/wallets once (checked against the server).
export async function seedOnce(defaults){
  const m=doc(db,'users',uid,'meta','app');
  let snap;
  try{snap=await getDocFromServer(m)}catch(e){return false} // offline: try again later
  if(snap.exists())return true;
  const ops=[];
  for(const [col,list] of Object.entries(defaults))list.forEach(obj=>ops.push({op:'put',col,obj}));
  const b=writeBatch(db);
  ops.forEach(o=>b.set(ref(o.col,o.obj.id),clean(o.obj)));
  b.set(m,{seeded:true,at:new Date().toISOString()});
  await b.commit();
  return true;
}
