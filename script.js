function enviarWhats(event){
event.preventDefault()


var nome = document.getElementById('nome').value;
var mensagem = document.getElementById('mensagem').value;
var telefone = '5511940287945';
var texto = `Olá, me chamo ${nome}, ${mensagem}`;
var msgFormatada = encodeURIComponent(texto);
var url = `https://whatsa.me/${telefone}}/?t=${msgFormatada}`
window.open(url, '_blank')

}