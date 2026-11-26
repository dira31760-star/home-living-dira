let jumlah = 0;
let total = 0;
let keranjang = [];

// MENAMBAHKAN PRODUK KE KERANJANG
function tambahKeranjang(harga) {
    jumlah++;
    total += harga;
    keranjang.push(harga);

    document.getElementById("jumlah").innerText = jumlah;
    document.getElementById("total").innerText =
        total.toLocaleString("id-ID");

    alert("Produk berhasil ditambahkan ke keranjang!");
}

// PENCARIAN PRODUK
function cariProduk() {
    let input = document.getElementById("cari").value.toLowerCase();
    let produk = document.querySelectorAll(".produk");

    produk.forEach(function(item) {
        item.style.display =
            item.innerText.toLowerCase().includes(input)
            ? "inline-block" : "none";
    });
}

// CHECKOUT
function checkout() {
    if (jumlah === 0) {
        alert("Keranjang masih kosong!");
    } else {
        alert("Checkout berhasil!\nJumlah barang: " +
            jumlah + "\nTotal: Rp" +
            total.toLocaleString("id-ID"));

        jumlah = 0;
        total = 0;
        keranjang = [];

        document.getElementById("jumlah").innerText = 0;
        document.getElementById("total").innerText = 0;
    }
}