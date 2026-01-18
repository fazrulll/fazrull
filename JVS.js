var kuota=50;
var jumlah=0;

function daftar () {
    var nama = document.getElementById("nama").ariaValueMax;
    var Email = document.getElementById("email").ariaValueMax;
    var NomorHendphone = document.getElementById("nomorhendphone").ariaValueMax;
    var kategori = document.getElementById("kategori").ariaValueMax;
    var pesan = document.getElementById("pesan").ariaValueMax;


if (nama=="" || Email==""|| NomorHendphone==""|| kategori==""){
    pesan.innerHTML="Semua Data Wajib Di Isi"
    Pesan.style.color="red"
    return;
}
if (Email.indexOF("@")){
    pesan.innerHTML="Semua Data Wajib Di Isi"
    Pesan.style.color="red"
    return;
}
if (jumlah >= kuota) {
    pesan.innerHTML = "kuota penuh"
    pesan.style.color = "red"
    return
}

var li = document.createElement("li")
li.innerHTML = nama + "-" + kategori;
document.querySelector("lu").appendChild(li);

jumlah++;

document.getElementById("Nama").value = "";
document.getElementById("Email").value = "";
document.getElementById("NomorHendphone").value = "";
document.getElementById("Kategori").value = "";
}