// =======================================
// PROGRAM KELOMPOKKAN PEMENANG MOTOGP
// =======================================

var motoGP = [
  {
    circuit: "Losail",
    location: "Qatar",
    winner: {
      firstName: "Andrea",
      lastName: "Dovizioso",
      country: "Italy"
    }
  },
  {
    circuit: "Autodromo",
    location: "Argentine",
    winner: {
      firstName: "Cal",
      lastName: "Crutchlow",
      country: "UK"
    }
  },
  {
    circuit: "De Jerez",
    location: "Spain",
    winner: {
      firstName: "Valentino",
      lastName: "Rossi",
      country: "Italy"
    }
  },
  {
    circuit: "Mugello",
    location: "Italy",
    winner: {
      firstName: "Andrea",
      lastName: "Dovizioso",
      country: "Italy"
    }
  }
];

// =======================================
// KELOMPOKKAN DATA BERDASARKAN NEGARA PEMENANG
// =======================================
function groupByCountry(races) {
  let result = {};

  for (let i = 0; i < races.length; i++) {
    let country = races[i].winner.country;
    let winnerName = `${races[i].winner.firstName} ${races[i].winner.lastName}`;
    let winLocation = `${races[i].circuit}, ${races[i].location}`;

    // kalau belum ada negaranya, buat dulu
    if (!result[country]) {
      result[country] = {
        winningCircuits: [],
        totalWin: 0
      };
    }

    // tambah data ke negara tersebut
    result[country].winningCircuits.push({
      name: winnerName,
      winLocation: winLocation
    });

    // tambah total menang
    result[country].totalWin++;
  }

  return result;
}

// =======================================
// HASIL OUTPUT
// =======================================
let grouped = groupByCountry(motoGP);
console.log(grouped);
