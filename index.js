let main=document.querySelector('main');
document.getElementById('btn').addEventListener("click",()=>{
let search=document.getElementById('search').value;
getweather(search);
})
const apiKey = "6b59a68eb9d4f8b6fb2ec3b86f9be93e";
async  function getweather(city) {
const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
const response=await fetch(url);
const  data= await response.json();
const url2=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
const res=await fetch(url2);
const data2= await res.json();
displayshow(data);
displaycard(data2);
}
let alldata=[];
let forecasttimezone=0;
let currentindex=0;
function displaycard(c){
    console.log(c);
    alldata=c.list;
    forecasttimezone=c.city.timezone;
    currentindex=0;
      render(currentindex)
}
function render(s){
let innercard=document.querySelector('.innercard');
let cardwidth=90;
innercard.innerHTML=''
let nextwidth=nxtbtn.offsetWidth;
let prevwidth=prevbtn.offsetWidth;
let btnswidth=nextwidth+prevwidth;
let innercardparentelement=innercard.parentElement.offsetWidth-btnswidth;
let itemperpage=Math.floor(innercardparentelement/cardwidth)|| 4
let visible=alldata.slice(s,s+itemperpage);
visible.forEach((item)=>{
let utcms=item.dt*1000;
let localms=utcms+(forecasttimezone*1000);
let localdate=new Date(localms);
let hours=localdate.getUTCHours();
let mints=localdate.getUTCMinutes();
let day=localdate.getUTCDay();
let daysname=['sun','mon','tues','wed','thurs','fri','Sat']
let days=daysname[day];
let ampm=hours>=12?'pm':'am';
hours=hours%12||12;
mints=mints<10?'0'+mints:mints;
let formatted=`${hours}:${mints}${ampm} ${days} ${item.main.temp} ${item.weather[0].description} ${item.weather[0].icon}`
let emoji='';
if(item.weather[0].icon.includes('d')){
 emoji+='☀️'
}else {
emoji+='🌙'
}
if(item.weather[0].icon.includes('02')){
emoji+='⛅';
}else if(item.weather[0].icon.includes('03')){
emoji+='☁️';
}else if(item.weather[0].icon.includes('04')){
emoji+='☁️☁️';
}else if(item.weather[0].icon.includes('09')){
emoji+='🌧️';
}else if(item.weather[0].icon.includes('10')){
emoji+='🌧️';
}else if(item.weather[0].icon.includes('11')){
emoji+='🌩️';
}else if(item.weather[0].icon.includes('13')){
emoji+='❄️';
}else if(item.weather[0].icon.includes('50')){
emoji+='🌫️';
}
innercard.innerHTML+=`
<div class='card'>
<P>${hours}:${mints} ${ampm}</P>
<h2>${days}</h2>
<P> ${emoji}</P>
<p> ${item.weather[0].description}</p>
<b>${item.main.temp}°C</b>
</div>`
})
if(s + itemperpage === alldata.length){
  document.getElementById('nextbtn').disabled;
}else if(s === 0){
  document.getElementById('prevbtn').disabled;
}
}
let nxtbtn=document.getElementById('nextbtn');
nxtbtn.addEventListener('click',()=>{
let innercard=document.querySelector('.innercard');
let cardwidth=90;
let innercardparentelement=innercard.parentElement.offsetWidth-80;
let itemperpage=Math.floor(innercardparentelement/cardwidth)|| 4
if(currentindex+itemperpage<alldata.length){
  currentindex=currentindex+itemperpage;
render(currentindex);
}
})
let prevbtn=document.getElementById('prevbtn');
prevbtn.addEventListener('click', () => {
  let cardWidth = 90;
  let wrapperWidth = document.querySelector('.innercard').parentElement.offsetWidth - 80;
  let itemsPerPage = Math.floor(wrapperWidth / cardWidth) || 4;
  if(currentindex - itemsPerPage >= 0){
    currentindex =currentindex- itemsPerPage;
    render(currentindex);
  }
});
function displayshow(d){
let div=document.querySelector('.result');
console.log(d);
let originalicon=d.weather[0].icon;
let emoji='';
if(d.weather[0].icon.includes('d')){
   emoji='☀️'
main.style.color='black'
}else{
emoji='🌙';
main.style.color='white';
}
if(originalicon.includes('01')){
if(originalicon.includes('n')){
let imageurl='https://t3.ftcdn.net/jpg/01/26/56/88/360_F_126568895_uC8Az3FyC5LTvmuyT2grst5TTKO0ietS.jpg';
main.style.backgroundImage=`url('${imageurl}')`;
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';  
main.style.color='white';
}else{
let imageurl='https://media.istockphoto.com/id/947314334/photo/blue-sky-with-bright-sun.jpg?s=612x612&w=0&k=20&c=XUlLAWDXBLYdTGIl6g_qHQ9IBBw4fBvkVuvL2dmVXQw=';
main.style.backgroundImage=`url('${imageurl}')`;
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';  
}
}
if(originalicon.includes('02')){
emoji+='☁️';
if(originalicon.includes('n')){
let imagurl=('https://static.vecteezy.com/system/resources/thumbnails/009/432/551/small_2x/night-sky-with-full-moon-and-clouds-vector.jpg');
main.style.backgroundImage=`url('${imagurl}')`;
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}else{
let imageurl='https://media.istockphoto.com/id/2184186360/photo/blue-sky-with-white-clouds-and-bright-sun.jpg?s=612x612&w=0&k=20&c=zgBqelDSBmM9w8DD0eD7brRF4bqMn0zKbg7-h9EQOtQ=';
main.style.backgroundImage=`url('${imagurl}')`;
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}
}else if(originalicon.includes('03')){
emoji+='☁️';
if(originalicon.includes('d')){
let imageurl='https://plus.unsplash.com/premium_photo-1733317236155-b0e1a2930f37?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2NhdHRlcmVkJTIwY2xvdWRzfGVufDB8fDB8fHww';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center';
main.style.backgroundRepeat='no-repeat'
}else{
let imageurl='https://png.pngtree.com/background/20250125/original/pngtree-serene-night-sky-full-moon-and-scattered-clouds-with-gentle-illumination-picture-image_15714293.jpg';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center';
main.style.backgroundRepeat='no-repeat';
main.style.color='white';
}
}else if(originalicon.includes('04')){
emoji+='☁️☁️';
if(originalicon.includes('n')){
let imageurl='https://plus.unsplash.com/premium_photo-1671230599803-68b5ed9ba4e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xvdWR5JTIwbmlnaHR8ZW58MHx8MHx8fDA%3D';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat'
main.style.color='white';
}else{
let imageurl='https://thumbs.dreamstime.com/b/broken-clouds-against-evening-blue-sky-7006555.jpg';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat'
}
}else if(originalicon.includes('09')){
emoji+='🌧️';
if(originalicon.includes('d')){
let imageurl='https://plus.unsplash.com/premium_photo-1666717576644-5701d3406840?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFpbiUyMHNob3dlcnxlbnwwfHwwfHx8MA%3D%3D';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat'
}else{
let imageurl='https://images.unsplash.com/photo-1704883038327-e9cd4c164455?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJhaW4lMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D'
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
main.style.color='white';
}
}else if(originalicon.includes('10')){
emoji+='🌧️';
if(originalicon.includes('d')){
let imageurl='https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=612x612&w=0&k=20&c=lNvbIw1wReb-owe7_rMgW8lZz1zElqs5BOY1AZhyRXs=';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}else{
let imageurl='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxk6FG6xLDhs1UGxJrnbLheUK5GgQO-_6G8nzos_Y1tiECqT8Oj8q68OEi&s=10';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}
}else if(originalicon.includes('11')){
emoji+='🌩️';
if(originalicon.includes('d')){
let imageurl='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgnWzU8XWwT4vI4j_qOyafrVHTCX7S61i1A_ZdaN5w3R834DBEFkHywMk&s=10';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}else{
let imageurl='https://media.istockphoto.com/id/1413876271/photo/lightning-strike-in-a-thunderstorm.jpg?s=612x612&w=0&k=20&c=TZhuf1H_qbJbiY14YwGvnMEMjF8cw0CQ1TJjGQ-tBGE=';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}
}else if(originalicon.includes('13')){
emoji+='❄️';
if(originalicon.includes('d')){
let imageurl='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj2PtdRYVfiIf8vltf7EWjiiPdZt2NxJJoREOobIN1-FecKX4UIrLvlmLw&s=10';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}else{
let imageurl='https://m.media-amazon.com/images/I/71wygmZMngL._AC_UF894,1000_QL80_.jpg';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}
}else if(originalicon.includes('50')){
emoji+='🌫️';
if(originalicon.includes('d')){
let imageurl='https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlzdHxlbnwwfHwwfHx8MA%3D%3D';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}else{
let imageurl='https://media.istockphoto.com/id/2186506425/photo/foggy-weather-lanterns-by-the-road-night-city.jpg?s=612x612&w=0&k=20&c=33_DBcM5kxShmf5ExiKJprgT_ENyXFT5qQlDk_VJe2Q=';
main.style.backgroundImage=`url('${imageurl}')`
main.style.backgroundSize='cover';
main.style.backgroundPosition='center'
main.style.backgroundRepeat='no-repeat';
}
}
div.innerHTML=`<h2> <span id='name'>${d.name}<span>,<span id='country'>${d.sys.country}</span></h2>
<h1>${d.main.temp}°C</h1>
  <b><p>feelslike  ${d.main.feels_like}°C</p></b> 
<h2>${d.weather[0]. description} ${emoji} </h2>
<div id='innerbox'>
<P class='p'>💧${d.main.humidity}%</P>
<P class='p'>💨${d.wind.speed}km/h
<P class='p'>👁${d.visibility/1000}km</P> 
   </div>
`
}
