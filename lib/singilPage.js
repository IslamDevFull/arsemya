function about(){
    let allNone = document.getElementsByClassName('allNone');
    for(let i = 0; i < allNone.length; i++){
        allNone[i].style.display = 'none';
    }
    document.getElementById('about').style.display = 'block';
    document.getElementById('uslugi').style.display = 'none';
    document.getElementById('perevoz').style.display = 'none';
    document.getElementById('info').style.display = 'none';

    document.getElementById('lang3').style.color = 'black';
    document.getElementById('lang4').style.color = '#ff4f81';
    document.getElementById('lang5').style.color = 'black';
    document.getElementById('lang12').style.color = 'black';
    document.getElementById('lang18').style.color = 'black';

}
function uslugi(){
    let allNone = document.getElementsByClassName('allNone');
    for(let i = 0; i < allNone.length; i++){
        allNone[i].style.display = 'none';
    }
    document.getElementById('about').style.display = 'none';
    document.getElementById('uslugi').style.display = 'block';
    document.getElementById('perevoz').style.display = 'none';
    document.getElementById('info').style.display = 'none';

    document.getElementById('lang3').style.color = 'black';
    document.getElementById('lang4').style.color = 'black';
    document.getElementById('lang5').style.color = '#ff4f81';
    document.getElementById('lang12').style.color = 'black';
    document.getElementById('lang18').style.color = 'black';

}
function perevoz(){
    let allNone = document.getElementsByClassName('allNone');
    for(let i = 0; i < allNone.length; i++){
        allNone[i].style.display = 'none';
    }
    document.getElementById('about').style.display = 'none';
    document.getElementById('uslugi').style.display = 'none';
    document.getElementById('perevoz').style.display = 'block';
    document.getElementById('info').style.display = 'none';
    
    document.getElementById('lang3').style.color = 'black';
    document.getElementById('lang4').style.color = 'black';
    document.getElementById('lang5').style.color = 'black';
    document.getElementById('lang12').style.color = '#ff4f81';
    document.getElementById('lang18').style.color = 'black';
}
function info(){
    let allNone = document.getElementsByClassName('allNone');
    for(let i = 0; i < allNone.length; i++){
        allNone[i].style.display = 'none';
    }
    document.getElementById('about').style.display = 'none';
    document.getElementById('uslugi').style.display = 'none';
    document.getElementById('perevoz').style.display = 'none';
    document.getElementById('info').style.display = 'block';

    document.getElementById('lang3').style.color = 'black';
    document.getElementById('lang4').style.color = 'black';
    document.getElementById('lang5').style.color = 'black';
    document.getElementById('lang12').style.color = 'black';
    document.getElementById('lang18').style.color = '#ff4f81';
    

}