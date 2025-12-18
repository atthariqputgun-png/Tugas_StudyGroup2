function buatTeh(input) {
    return new Promise(function (resolve, reject) {
        console.log("Sedang merebus air... Tunggu 2 detik.");

        setTimeout(function () {
            if (input === "Gula Batu") {
                resolve("Teh Gula Batu siap dinikmati!");
            } else {
                reject("Maaf, stok gula batu habis.");
            }
        }, 2000);
    });        
}

buatTeh("Gula Batu")
    .then(function (hasil) {
        console.log(hasil);
    })
    .catch(function (error){console.log(error);})