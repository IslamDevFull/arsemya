function about(){
    let allNone = document.getElementsByClassName('allNone');
    for(let i = 0; i < allNone.length; i++){
        allNone[i].style.display = 'none';
    }
    document.getElementById('about').style.display = 'block';
    document.getElementById('lang3').style.color = 'black';
    document.getElementById('lang4').style.color = '#ff4f81';

}