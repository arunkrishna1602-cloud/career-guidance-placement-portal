function saveProfile(){
let name=document.getElementById('name').value;
let skill=document.getElementById('skill').value;
if(!name||!skill)return;
let data=JSON.parse(localStorage.getItem('profiles')||'[]');
data.push({name,skill});
localStorage.setItem('profiles',JSON.stringify(data));
loadProfiles();
}
function loadProfiles(){
let data=JSON.parse(localStorage.getItem('profiles')||'[]');
let list=document.getElementById('profiles');
list.innerHTML='';
data.forEach(p=>{
let li=document.createElement('li');
li.textContent=p.name+' - '+p.skill;
list.appendChild(li);
});
}
loadProfiles();
