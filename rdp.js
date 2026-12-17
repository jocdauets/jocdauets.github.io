function calcular_rdp(_partides, show=null) {
	var rdp = {};
	var rdp_historic = {};
	for (var i = 0; i < _partides.length; i ++) {
		var partida = _partides[i];
		var afegir = false;
		if (partida.rdp_extra == true) {
			afegir = true;
			for (var j = 0; j < partida.jugadors.length; j ++) {
				jugador = partida.jugadors[j];
				if (rdp[jugador] == null) {
					rdp[jugador] = 50 + partida.rdp[jugador];
				} else {
					rdp[jugador] += partida.rdp[jugador];
				}
			}
		} else if (partida.puntua_rdp == true || partida.puntua_rdp == null) {
			afegir = true;
			var puntuacio_partida = puntuacions(partida);
			for (var j = 0; j < partida.jugadors.length; j ++) {
				if (rdp[partida.jugadors[j]] == null) {
					rdp[partida.jugadors[j]] = 50;
				}
			}
			// càlcul rdp
			var lliga = calcular_lliga(rdp);
			if (show == i) {
				for (var j = 0; j < partida.jugadors.length; j ++) {
					console.log("Grup " + partida.jugadors[j] + ": " + lliga[partida.jugadors[j]]);
				}
			}
			var nou_rdp = {};
			for (var j = 0; j < partida.jugadors.length; j ++) {
				nou_rdp[partida.jugadors[j]] = 0;
			}
			if (partida.sistema_daus == 1 || partida.sistema_daus == 2 || partida.sistema_daus == 3) {
				for (var j = 0; j < partida.jugadors.length; j ++) {
					for (var k = 0; k < j; k ++) {
						if (puntuacio_partida[partida.jugadors[j]] < puntuacio_partida[partida.jugadors[k]]) {
							nou_rdp[partida.jugadors[j]] --;
							nou_rdp[partida.jugadors[k]] ++;
							if (i == show) {
								console.log(partida.jugadors[k] + " +1 | " + partida.jugadors[j] + " -1");
							}
							if (partida.sistema_daus == 1 || partida.sistema_daus == 2) {
								if (lliga[partida.jugadors[k]] > lliga[partida.jugadors[j]]) {								
									nou_rdp[partida.jugadors[j]] --;
									nou_rdp[partida.jugadors[k]] ++;
								}
							}
						} else if (puntuacio_partida[partida.jugadors[k]] < puntuacio_partida[partida.jugadors[j]]) {
							nou_rdp[partida.jugadors[k]] --;
							nou_rdp[partida.jugadors[j]] ++;
							if (i == show) {
								console.log(partida.jugadors[j] + " +1 | " + partida.jugadors[k] + " -1");
							}
							if (partida.sistema_daus == 1 || partida.sistema_daus == 2) {
								if (lliga[partida.jugadors[j]] > lliga[partida.jugadors[k]]) {
									nou_rdp[partida.jugadors[k]] --;
									nou_rdp[partida.jugadors[j]] ++;
								}
							}
						}
					}
				}
				if (partida.sistema_daus == null || partida.sistema_daus == 3) {
					for (var j = 0; j < partida.jugadors.length; j ++) {
						var jugador = partida.jugadors[j];
						var max = null;
						var millors = [];
						for (var k = 0; k < partida.jugadors.length; k ++) {
							if (lliga[jugador] < lliga[partida.jugadors[k]] && puntuacio_partida[jugador] < puntuacio_partida[partida.jugadors[k]]) {
								if (max == null || puntuacio_partida[partida.jugadors[k]] > max) {
									max = puntuacio_partida[partida.jugadors[k]];
									millors = [partida.jugadors[k]];
								} else if (puntuacio_partida[partida.jugadors[k]] == max) {
									millors.push(partida.jugadors[k]);
								}
							}
						}
						if (max != null) {
							nou_rdp[jugador] -= 1;
							if (show == i) {
								console.log(jugador + " -1");
							}
							for (var k = 0; k < millors.length; k ++) {
								nou_rdp[millors[k]] += 1/millors.length;
								if (show == i) {
									console.log(millors[k] + " +" + (1/millors.length).toString());
								}
							}
						}
					}
				}
				var mitjana_taula = 0;
				for (var j = 0; j < partida.jugadors.length; j ++) {
					mitjana_taula += puntuacio_partida[partida.jugadors[j]];
				}
				mitjana_taula = mitjana_taula/partida.jugadors.length;
				if (show == i) {
					console.log("Mitjana taula: " + mitjana_taula.toString());
				}
				for (var j = 0; j < partida.jugadors.length; j ++) {
					if (partida.sistema_daus == 1) {
						nou_rdp[partida.jugadors[j]] += 10*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1);
						if (show == i) {
							console.log(partida.jugadors[j] + ": " + (10*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1)).toString());
						}
					} else if (partida.sistema_daus == 2) {
						nou_rdp[partida.jugadors[j]] += 3*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1);
						if (show == i) {
							console.log(partida.jugadors[j] + ": " + (3*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1)).toString());
						}
					} else if (partida.sistema_daus == 3 || partida.sistema_daus == null) {
						nou_rdp[partida.jugadors[j]] += 5*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1);
						if (show == i) {
							console.log(partida.jugadors[j] + ": " + (5*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1)).toString());
						}
					}
				}
				if (partida.multiplicador_rdp != null) {
					for (var j = 0; j < partida.jugadors.length; j ++) {
						nou_rdp[partida.jugadors[j]] *= partida.multiplicador_rdp;
					}
				}

				for (var j = 0; j < partida.jugadors.length; j ++) {
					var increment = 0;
					if (partida.sistema_daus == 1) {
						increment = Math.round(nou_rdp[partida.jugadors[j]]);
					} else if (partida.sistema_daus == 2 || partida.sistema_daus == 3 || partida.sistema_daus == null) {
						increment = Math.round(nou_rdp[partida.jugadors[j]]);
						if (increment <= -5 && (partida.multiplicador_rdp == 1 || partida.multiplicador_rdp == null)) {
							if (show == i) {
								console.log("Punt de gràcia: " + partida.jugadors[j] + " +1");
							}
							increment ++;
						}
					}
					rdp[partida.jugadors[j]] += increment;
				}
			} else if (partida.sistema_daus == 4 || partida.sistema_daus == null) {
				// càlcul rdp
				var lliga = calcular_lliga(rdp);
				var nou_rdp = {};
				for (var j = 0; j < partida.jugadors.length; j ++) {
					nou_rdp[partida.jugadors[j]] = 0;
				}

				// segons posició partida & segons mitjana taula
				var mitjana_taula = 0;
				for (var j = 0; j < partida.jugadors.length; j ++) {
					mitjana_taula += puntuacio_partida[partida.jugadors[j]];
					for (var k = 0; k < j; k ++) {
						if (puntuacio_partida[partida.jugadors[j]] < puntuacio_partida[partida.jugadors[k]]) {
							nou_rdp[partida.jugadors[j]] -= 1;
							nou_rdp[partida.jugadors[k]] += 1;
						} else if (puntuacio_partida[partida.jugadors[k]] < puntuacio_partida[partida.jugadors[j]]) {
							nou_rdp[partida.jugadors[k]] -= 1;
							nou_rdp[partida.jugadors[j]] += 1;
						}
					}
				}
				mitjana_taula = mitjana_taula/partida.jugadors.length;
				for (var j = 0; j < partida.jugadors.length; j ++) {
					nou_rdp[partida.jugadors[j]] = 2/(partida.jugadors.length-1)*nou_rdp[partida.jugadors[j]] + 3*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula-1);
				}

				// segons grup (capdavanter, boldró, cua)
				for (var j = 0; j < partida.jugadors.length; j ++) {
					var jugador = partida.jugadors[j];
					var guanyen = [];
					var puntuacio_guanyen = null;
					for (var k = 0; k < partida.jugadors.length; k ++) {
						if (k != j && lliga[partida.jugadors[k]] > lliga[jugador] && puntuacio_partida[partida.jugadors[k]] > puntuacio_partida[jugador]) {
							if (puntuacio_guanyen == null || puntuacio_partida[partida.jugadors[k]] > puntuacio_guanyen) {
								guanyen = [partida.jugadors[k]];
							} else if (puntuacio_partida[partida.jugadors[k]] == puntuacio_guanyen) {
								guanyen.push(partida.jugadors[k]);
							}
						}
					}
					for (var k = 0; k < guanyen.length; k ++) {
						nou_rdp[guanyen[k]] += 1/guanyen.length;
					}
					if (guanyen.length > 0) {
						nou_rdp[jugador] -= 1;
					}
				}

				for (var j = 0; j < partida.jugadors.length; j ++) {
					rdp[partida.jugadors[j]] = Math.round(10*(rdp[partida.jugadors[j]] + nou_rdp[partida.jugadors[j]]))/10;
				}
			}
			if (show == i) {
				console.log(nou_rdp);
			}
		}
		if (afegir == true){
			var dia = new Date();
			dia.setDate(parseInt(partida.data.split("-")[0]));
			dia.setMonth(parseInt(partida.data.split("-")[1])-1);
			dia.setYear(parseInt(partida.data.split("-")[2]));
			rdp_historic[dia] = {};
			for (var j = 0; j < Object.keys(rdp).length; j ++) {
				var jugador = Object.keys(rdp)[j];
				rdp_historic[dia][jugador] = rdp[jugador];
			}
		}
	}
	return rdp_historic;
}

function calcular_lliga(rdp) {
	var array_rdp_antic = Object.values(rdp);
	var jugadors = Object.keys(rdp);
	var quartil1 = calcQuartile(array_rdp_antic, 0.25);
	var quartil3 = calcQuartile(array_rdp_antic, 0.75);
	var lliga = {};
	for (var j = 0; j < jugadors.length; j ++) {
		if (rdp[jugadors[j]] < quartil1) {
			lliga[jugadors[j]] = 3;
		} else if (rdp[jugadors[j]] > quartil3) {
			lliga[jugadors[j]] = 1;
		} else {
			lliga[jugadors[j]] = 2;
		}
	}
	return lliga;
}

function calcular_rdp_data(data, _partides) {
	data.setHours(23);
    data.setMinutes(59);
    data.setSeconds(59);

    //const [ultim,grup] = calcular_rdp(_partides);
    const rdp_historic = calcular_rdp(_partides);
    var ultim = null;
    var ultima_data = null;
    for (var i = 0; i < Object.keys(rdp_historic).length; i ++) {
        const data_provisional = new Date(Object.keys(rdp_historic)[i]);
        if (ultima_data == null && data_provisional <= data) {
            ultima_data = data_provisional;
            ultim = rdp_historic[ultima_data];
        } else if (ultima_data != null) {
            if (ultima_data < data_provisional && data_provisional <= data) {
                ultima_data = data_provisional;
                ultim = rdp_historic[ultima_data]
            }
        }
    }
    return ultim;
}

function __text_actualitzacio_setmanal(data, _partides) {
	const anterior = new Date();
	anterior.setDate(data.getDate()-7);
	const s_anterior = new Date();
	s_anterior.setDate(anterior.getDate()+1)

	const rdp = calcular_rdp_data(data, _partides);
	const rdp_anterior = calcular_rdp_data(anterior, _partides);
	const lliga = calcular_lliga(rdp);
	const lliga_anterior = calcular_lliga(rdp);

	var text = "*Actualització setmana " + s_anterior.getDate().toString() + "/" + (s_anterior.getMonth()+1).toString() + "-" + data.getDate().toString() + "/" + (data.getMonth()+1).toString() + "*\n\n\n";
	
	// Grup capdavanter mundial
	text += "_Grup capdavanter mundial 🌍_\n\n";

	return text;
}


/** Calculate the 'q' quartile of an array of values
*
* @arg arr - array of values
* @arg q - percentile to calculate (e.g. 0.95)
*/
function calcQuartile(arr,q){
    var a = arr.slice();

    // Sort the array into ascending order
    data = sortArr(a);

    // Work out the position in the array of the percentile point
    var p = ((data.length) - 1) * q;
    var b = Math.floor(p);

    // Work out what we rounded off (if anything)
    var remainder = p - b;

    // See whether that data exists directly
    if (data[b+1]!==undefined){
        return parseFloat(data[b]) + remainder * (parseFloat(data[b+1]) - parseFloat(data[b]));
    }else{
        return parseFloat(data[b]);
    }
}

/** Sort values into ascending order
*
*/
function sortArr(arr){
    var ary = arr.slice();
    ary.sort(function(a,b){ return parseFloat(a) - parseFloat(b);});
    return ary;
}





/// CODI REPETIT!!! S'HAURIA DE CORREGIR

function maxim_unic(partida) {
	const n = partida.puntuacions[partida.jugadors[0]].length;
	var resultat = [];
	for (var i = 0; i < n; i ++) {
		var maxim = partida.puntuacions[partida.jugadors[0]][i];
		var unic = true;
		var jugador_maxim = partida.jugadors[0];
		for (var j = 1; j < partida.jugadors.length; j ++) {
			if (partida.puntuacions[partida.jugadors[j]][i] == maxim) {
				unic = false;
			} else if (partida.puntuacions[partida.jugadors[j]][i] > maxim) {
				maxim = partida.puntuacions[partida.jugadors[j]][i];
				unic = true;
				jugador_maxim = partida.jugadors[j];
			}
		}
		if (unic == true) {
			resultat.push(jugador_maxim);
		} else {
			resultat.push(false);
		}
	}
	return resultat;
}

function minim_no_unic(partida) {
	const n = partida.puntuacions[partida.jugadors[0]].length;
	var resultat = [];
	for (var i = 0; i < n; i ++) {
		var minim = partida.puntuacions[partida.jugadors[0]][i];
		var jugadors_minims = [partida.jugadors[0]];
		for (var j = 1; j < partida.jugadors.length; j ++) {
			if (partida.puntuacions[partida.jugadors[j]][i] == minim) {
				jugadors_minims.push(partida.jugadors[j]);
			} else if (partida.puntuacions[partida.jugadors[j]][i] < minim) {
				jugadors_minims = [partida.jugadors[j]];
			}
		}
		resultat.push(jugadors_minims);
	}
	return resultat;
}

function puntuacions(partida) {
	const n = partida.puntuacions[partida.jugadors[0]].length;

	// Categories tatxades
	var categories_tatxades = [];
	if ("trumfo" in partida) {
		for (var i = 0; i < n; i ++) {
			for (var j = 0; j < partida.trumfo[i].length; j ++) {
				var text = partida.trumfo[i][j].split("-");
				if (text[0] == "tatxar" && text.length == 2) {
					categories_tatxades.push(parseInt(text[1]));
				}
			}
		}
	}

	// Suma de punts
	resultat = {};
	for (var i = 0; i < partida.jugadors.length; i ++) {
		resultat[partida.jugadors[i]] = 0;
		for (var j = 0; j < n; j ++) {
			if (categories_tatxades.includes(j) == false) {
				resultat[partida.jugadors[i]] += partida.puntuacions[partida.jugadors[i]][j];
			}
		}
	}

	// Propines
	var maxim_unic_partida = maxim_unic(partida);
	for (var i = 0; i < n; i ++) {
		if (categories_tatxades.includes(i) == false) {
			if (maxim_unic_partida[i] != false) {
				resultat[maxim_unic_partida[i]] += 5;
			}
		}
	}

	// Trumfos
	if ("trumfo" in partida) {
		var minim_no_unic_partida = minim_no_unic(partida);
		for (var i = 0; i < n; i ++) {
			if (categories_tatxades.includes(i) == false) {
				for (var j = 0; j < partida.trumfo[i].length; j ++) {
					if (partida.trumfo[i][j] == "penyora") {
						for (var k = 0; k < minim_no_unic_partida[i].length; k ++) {
							resultat[minim_no_unic_partida[i][k]] -= 5;
						}
					}
				}
			}
		}
	}

	return resultat;
}function calcular_rdp(_partides, show=null) {
	var rdp = {};
	var rdp_historic = {};
	for (var i = 0; i < _partides.length; i ++) {
		var partida = _partides[i];
		var afegir = false;
		if (partida.rdp_extra == true) {
			afegir = true;
			for (var j = 0; j < partida.jugadors.length; j ++) {
				jugador = partida.jugadors[j];
				if (rdp[jugador] == null) {
					rdp[jugador] = 50 + partida.rdp[jugador];
				} else {
					rdp[jugador] += partida.rdp[jugador];
				}
			}
		} else if (partida.puntua_rdp == true || partida.puntua_rdp == null) {
			afegir = true;
			var puntuacio_partida = puntuacions(partida);
			for (var j = 0; j < partida.jugadors.length; j ++) {
				if (rdp[partida.jugadors[j]] == null) {
					rdp[partida.jugadors[j]] = 50;
				}
			}
			// càlcul rdp
			var lliga = calcular_lliga(rdp);
			if (show == i) {
				for (var j = 0; j < partida.jugadors.length; j ++) {
					console.log("Grup " + partida.jugadors[j] + ": " + lliga[partida.jugadors[j]]);
				}
			}
			var nou_rdp = {};
			for (var j = 0; j < partida.jugadors.length; j ++) {
				nou_rdp[partida.jugadors[j]] = 0;
			}
			if (partida.sistema_daus == 1 || partida.sistema_daus == 2 || partida.sistema_daus == 3) {
				for (var j = 0; j < partida.jugadors.length; j ++) {
					for (var k = 0; k < j; k ++) {
						if (puntuacio_partida[partida.jugadors[j]] < puntuacio_partida[partida.jugadors[k]]) {
							nou_rdp[partida.jugadors[j]] --;
							nou_rdp[partida.jugadors[k]] ++;
							if (i == show) {
								console.log(partida.jugadors[k] + " +1 | " + partida.jugadors[j] + " -1");
							}
							if (partida.sistema_daus == 1 || partida.sistema_daus == 2) {
								if (lliga[partida.jugadors[k]] > lliga[partida.jugadors[j]]) {								
									nou_rdp[partida.jugadors[j]] --;
									nou_rdp[partida.jugadors[k]] ++;
								}
							}
						} else if (puntuacio_partida[partida.jugadors[k]] < puntuacio_partida[partida.jugadors[j]]) {
							nou_rdp[partida.jugadors[k]] --;
							nou_rdp[partida.jugadors[j]] ++;
							if (i == show) {
								console.log(partida.jugadors[j] + " +1 | " + partida.jugadors[k] + " -1");
							}
							if (partida.sistema_daus == 1 || partida.sistema_daus == 2) {
								if (lliga[partida.jugadors[j]] > lliga[partida.jugadors[k]]) {
									nou_rdp[partida.jugadors[k]] --;
									nou_rdp[partida.jugadors[j]] ++;
								}
							}
						}
					}
				}
				if (partida.sistema_daus == null || partida.sistema_daus == 3) {
					for (var j = 0; j < partida.jugadors.length; j ++) {
						var jugador = partida.jugadors[j];
						var max = null;
						var millors = [];
						for (var k = 0; k < partida.jugadors.length; k ++) {
							if (lliga[jugador] < lliga[partida.jugadors[k]] && puntuacio_partida[jugador] < puntuacio_partida[partida.jugadors[k]]) {
								if (max == null || puntuacio_partida[partida.jugadors[k]] > max) {
									max = puntuacio_partida[partida.jugadors[k]];
									millors = [partida.jugadors[k]];
								} else if (puntuacio_partida[partida.jugadors[k]] == max) {
									millors.push(partida.jugadors[k]);
								}
							}
						}
						if (max != null) {
							nou_rdp[jugador] -= 1;
							if (show == i) {
								console.log(jugador + " -1");
							}
							for (var k = 0; k < millors.length; k ++) {
								nou_rdp[millors[k]] += 1/millors.length;
								if (show == i) {
									console.log(millors[k] + " +" + (1/millors.length).toString());
								}
							}
						}
					}
				}
				var mitjana_taula = 0;
				for (var j = 0; j < partida.jugadors.length; j ++) {
					mitjana_taula += puntuacio_partida[partida.jugadors[j]];
				}
				mitjana_taula = mitjana_taula/partida.jugadors.length;
				if (show == i) {
					console.log("Mitjana taula: " + mitjana_taula.toString());
				}
				for (var j = 0; j < partida.jugadors.length; j ++) {
					if (partida.sistema_daus == 1) {
						nou_rdp[partida.jugadors[j]] += 10*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1);
						if (show == i) {
							console.log(partida.jugadors[j] + ": " + (10*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1)).toString());
						}
					} else if (partida.sistema_daus == 2) {
						nou_rdp[partida.jugadors[j]] += 3*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1);
						if (show == i) {
							console.log(partida.jugadors[j] + ": " + (3*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1)).toString());
						}
					} else if (partida.sistema_daus == 3 || partida.sistema_daus == null) {
						nou_rdp[partida.jugadors[j]] += 5*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1);
						if (show == i) {
							console.log(partida.jugadors[j] + ": " + (5*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula - 1)).toString());
						}
					}
				}
				if (partida.multiplicador_rdp != null) {
					for (var j = 0; j < partida.jugadors.length; j ++) {
						nou_rdp[partida.jugadors[j]] *= partida.multiplicador_rdp;
					}
				}

				for (var j = 0; j < partida.jugadors.length; j ++) {
					var increment = 0;
					if (partida.sistema_daus == 1) {
						increment = Math.round(nou_rdp[partida.jugadors[j]]);
					} else if (partida.sistema_daus == 2 || partida.sistema_daus == 3 || partida.sistema_daus == null) {
						increment = Math.round(nou_rdp[partida.jugadors[j]]);
						if (increment <= -5 && (partida.multiplicador_rdp == 1 || partida.multiplicador_rdp == null)) {
							if (show == i) {
								console.log("Punt de gràcia: " + partida.jugadors[j] + " +1");
							}
							increment ++;
						}
					}
					rdp[partida.jugadors[j]] += increment;
				}
			} else if (partida.sistema_daus == 4 || partida.sistema_daus == null) {
				// càlcul rdp
				var lliga = calcular_lliga(rdp);
				var nou_rdp = {};
				for (var j = 0; j < partida.jugadors.length; j ++) {
					nou_rdp[partida.jugadors[j]] = 0;
				}

				// segons posició partida & segons mitjana taula
				var mitjana_taula = 0;
				for (var j = 0; j < partida.jugadors.length; j ++) {
					mitjana_taula += puntuacio_partida[partida.jugadors[j]];
					for (var k = 0; k < j; k ++) {
						if (puntuacio_partida[partida.jugadors[j]] < puntuacio_partida[partida.jugadors[k]]) {
							nou_rdp[partida.jugadors[j]] -= 1;
							nou_rdp[partida.jugadors[k]] += 1;
						} else if (puntuacio_partida[partida.jugadors[k]] < puntuacio_partida[partida.jugadors[j]]) {
							nou_rdp[partida.jugadors[k]] -= 1;
							nou_rdp[partida.jugadors[j]] += 1;
						}
					}
				}
				mitjana_taula = mitjana_taula/partida.jugadors.length;
				for (var j = 0; j < partida.jugadors.length; j ++) {
					nou_rdp[partida.jugadors[j]] = 2/(partida.jugadors.length-1)*nou_rdp[partida.jugadors[j]] + 3*(puntuacio_partida[partida.jugadors[j]]/mitjana_taula-1);
				}

				// segons grup (capdavanter, boldró, cua)
				for (var j = 0; j < partida.jugadors.length; j ++) {
					var jugador = partida.jugadors[j];
					var guanyen = [];
					var puntuacio_guanyen = null;
					for (var k = 0; k < partida.jugadors.length; k ++) {
						if (k != j && lliga[partida.jugadors[k]] > lliga[jugador] && puntuacio_partida[partida.jugadors[k]] > puntuacio_partida[jugador]) {
							if (puntuacio_guanyen == null || puntuacio_partida[partida.jugadors[k]] > puntuacio_guanyen) {
								guanyen = partida.jugadors[k];
							} else if (puntuacio_partida[partida.jugadors[k]] == puntuacio_guanyen) {
								guanyen.append(partida.jugadors[k]);
							}
						}
					}
					for (var k = 0; k < guanyen.length; k ++) {
						nou_rdp[guanyen[k]] += 1/guanyen.length;
					}
					if (guanyen.length > 0) {
						nou_rdp[jugador] -= 1;
					}
				}

				for (var j = 0; j < partida.jugadors.length; j ++) {
					rdp[partida.jugadors[j]] = Math.round(10*(rdp[partida.jugadors[j]] + nou_rdp[partida.jugadors[j]]))/10;
				}
			}
			if (show == i) {
				console.log(nou_rdp);
			}
		}
		if (afegir == true){
			var dia = new Date();
			dia.setDate(parseInt(partida.data.split("-")[0]));
			dia.setMonth(parseInt(partida.data.split("-")[1])-1);
			dia.setYear(parseInt(partida.data.split("-")[2]));
			rdp_historic[dia] = {};
			for (var j = 0; j < Object.keys(rdp).length; j ++) {
				var jugador = Object.keys(rdp)[j];
				rdp_historic[dia][jugador] = rdp[jugador];
			}
		}
	}
	return rdp_historic;
}

function calcular_lliga(rdp) {
	var array_rdp_antic = Object.values(rdp);
	var jugadors = Object.keys(rdp);
	var quartil1 = calcQuartile(array_rdp_antic, 0.25);
	var quartil3 = calcQuartile(array_rdp_antic, 0.75);
	var lliga = {};
	for (var j = 0; j < jugadors.length; j ++) {
		if (rdp[jugadors[j]] < quartil1) {
			lliga[jugadors[j]] = 3;
		} else if (rdp[jugadors[j]] > quartil3) {
			lliga[jugadors[j]] = 1;
		} else {
			lliga[jugadors[j]] = 2;
		}
	}
	return lliga;
}

function calcular_rdp_data(data, _partides) {
	data.setHours(23);
    data.setMinutes(59);
    data.setSeconds(59);

    //const [ultim,grup] = calcular_rdp(_partides);
    const rdp_historic = calcular_rdp(_partides);
    var ultim = null;
    var ultima_data = null;
    for (var i = 0; i < Object.keys(rdp_historic).length; i ++) {
        const data_provisional = new Date(Object.keys(rdp_historic)[i]);
        if (ultima_data == null && data_provisional <= data) {
            ultima_data = data_provisional;
            ultim = rdp_historic[ultima_data];
        } else if (ultima_data != null) {
            if (ultima_data < data_provisional && data_provisional <= data) {
                ultima_data = data_provisional;
                ultim = rdp_historic[ultima_data]
            }
        }
    }
    return ultim;
}

function __text_actualitzacio_setmanal(data, _partides) {
	const anterior = new Date();
	anterior.setDate(data.getDate()-7);
	const s_anterior = new Date();
	s_anterior.setDate(anterior.getDate()+1)

	const rdp = calcular_rdp_data(data, _partides);
	const rdp_anterior = calcular_rdp_data(anterior, _partides);
	const lliga = calcular_lliga(rdp);
	const lliga_anterior = calcular_lliga(rdp);

	var text = "*Actualització setmana " + s_anterior.getDate().toString() + "/" + (s_anterior.getMonth()+1).toString() + "-" + data.getDate().toString() + "/" + (data.getMonth()+1).toString() + "*\n\n\n";
	
	// Grup capdavanter mundial
	text += "_Grup capdavanter mundial 🌍_\n\n";

	return text;
}


/** Calculate the 'q' quartile of an array of values
*
* @arg arr - array of values
* @arg q - percentile to calculate (e.g. 0.95)
*/
function calcQuartile(arr,q){
    var a = arr.slice();

    // Sort the array into ascending order
    data = sortArr(a);

    // Work out the position in the array of the percentile point
    var p = ((data.length) - 1) * q;
    var b = Math.floor(p);

    // Work out what we rounded off (if anything)
    var remainder = p - b;

    // See whether that data exists directly
    if (data[b+1]!==undefined){
        return parseFloat(data[b]) + remainder * (parseFloat(data[b+1]) - parseFloat(data[b]));
    }else{
        return parseFloat(data[b]);
    }
}

/** Sort values into ascending order
*
*/
function sortArr(arr){
    var ary = arr.slice();
    ary.sort(function(a,b){ return parseFloat(a) - parseFloat(b);});
    return ary;
}





/// CODI REPETIT!!! S'HAURIA DE CORREGIR

function maxim_unic(partida) {
	const n = partida.puntuacions[partida.jugadors[0]].length;
	var resultat = [];
	for (var i = 0; i < n; i ++) {
		var maxim = partida.puntuacions[partida.jugadors[0]][i];
		var unic = true;
		var jugador_maxim = partida.jugadors[0];
		for (var j = 1; j < partida.jugadors.length; j ++) {
			if (partida.puntuacions[partida.jugadors[j]][i] == maxim) {
				unic = false;
			} else if (partida.puntuacions[partida.jugadors[j]][i] > maxim) {
				maxim = partida.puntuacions[partida.jugadors[j]][i];
				unic = true;
				jugador_maxim = partida.jugadors[j];
			}
		}
		if (unic == true) {
			resultat.push(jugador_maxim);
		} else {
			resultat.push(false);
		}
	}
	return resultat;
}

function minim_no_unic(partida) {
	const n = partida.puntuacions[partida.jugadors[0]].length;
	var resultat = [];
	for (var i = 0; i < n; i ++) {
		var minim = partida.puntuacions[partida.jugadors[0]][i];
		var jugadors_minims = [partida.jugadors[0]];
		for (var j = 1; j < partida.jugadors.length; j ++) {
			if (partida.puntuacions[partida.jugadors[j]][i] == minim) {
				jugadors_minims.push(partida.jugadors[j]);
			} else if (partida.puntuacions[partida.jugadors[j]][i] < minim) {
				jugadors_minims = [partida.jugadors[j]];
			}
		}
		resultat.push(jugadors_minims);
	}
	return resultat;
}

function puntuacions(partida) {
	const n = partida.puntuacions[partida.jugadors[0]].length;

	// Categories tatxades
	var categories_tatxades = [];
	if ("trumfo" in partida) {
		for (var i = 0; i < n; i ++) {
			for (var j = 0; j < partida.trumfo[i].length; j ++) {
				var text = partida.trumfo[i][j].split("-");
				if (text[0] == "tatxar" && text.length == 2) {
					categories_tatxades.push(parseInt(text[1]));
				}
			}
		}
	}

	// Suma de punts
	resultat = {};
	for (var i = 0; i < partida.jugadors.length; i ++) {
		resultat[partida.jugadors[i]] = 0;
		for (var j = 0; j < n; j ++) {
			if (categories_tatxades.includes(j) == false) {
				resultat[partida.jugadors[i]] += partida.puntuacions[partida.jugadors[i]][j];
			}
		}
	}

	// Propines
	var maxim_unic_partida = maxim_unic(partida);
	for (var i = 0; i < n; i ++) {
		if (categories_tatxades.includes(i) == false) {
			if (maxim_unic_partida[i] != false) {
				resultat[maxim_unic_partida[i]] += 5;
			}
		}
	}

	// Trumfos
	if ("trumfo" in partida) {
		var minim_no_unic_partida = minim_no_unic(partida);
		for (var i = 0; i < n; i ++) {
			if (categories_tatxades.includes(i) == false) {
				for (var j = 0; j < partida.trumfo[i].length; j ++) {
					if (partida.trumfo[i][j] == "penyora") {
						for (var k = 0; k < minim_no_unic_partida[i].length; k ++) {
							resultat[minim_no_unic_partida[i][k]] -= 5;
						}
					}
				}
			}
		}
	}

	return resultat;
}
