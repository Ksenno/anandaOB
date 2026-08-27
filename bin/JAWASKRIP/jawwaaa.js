let inuser = prompt("Masukkan Username Anda :");
let inpass = prompt("Masukkan Password Anda :");
let injurusan = prompt("Masukkan Jurusan Anda :");

if(inuser == "Admin" && inpass == "1234" && injurusan == "RPL") {
    alert("Selamat Datang ADMIN DUTA");
} else {
    alert("Gagal Memasuki Akun");
}