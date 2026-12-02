window.TRIP = {
  "title": "Asie 2027",
  "subtitle": "Taïwan · Chine · Hong Kong",
  "departure": "2027-03-06",
  "returnDate": "2027-03-29",
  "note": "Vols : Paris → Taipei EVA Air BR88 (sam. 6 mars 11h20 → dim. 7 mars 7h20). Taipei → Chengdu EVA Air lun. 15 mars 14h20 (à confirmer). Tout se modifie dans trip.js.",
  "countries": [
    {
      "id": "tw",
      "name": "Taïwan",
      "flag": "🇹🇼",
      "status": "planned",
      "from": "2027-03-07",
      "to": "2027-03-15",
      "days": [
        {
          "key": "J0",
          "date": "2027-03-06",
          "title": "Départ de Paris",
          "summary": "Vol EVA Air BR88, Paris CDG 11h20 → Taipei Taoyuan le lendemain à 7h20 (13 h de vol). Nuit dans l'avion.",
          "color": "#64748b",
          "stops": [],
          "center": [
            25.0777,
            121.2325
          ]
        },
        {
          "key": "J1",
          "date": "2027-03-07",
          "title": "Arrivée & Taipei, vieux quartiers",
          "summary": "Atterrissage à 7h20, bagages à l'hôtel, puis Dihua Street, temple Longshan, coucher de soleil sur Taipei 101 et marché de nuit de Raohe. Rythme léger, décalage horaire oblige.",
          "sleep": "Taipei",
          "color": "#c2410c",
          "stops": [
            {
              "order": 1,
              "name": "Arrivée à l'aéroport de Taoyuan",
              "time": "7h20",
              "info": "Vol BR88. MRT express de l'aéroport jusqu'à Taipei Main Station (~40 min). Déposer les bagages à l'hôtel (demander un check-in anticipé, ou réserver la nuit du 6 pour avoir la chambre dès l'arrivée). Journée à rythme tranquille à cause du décalage horaire.",
              "address": "桃園國際機場第二航廈",
              "lat": 25.0777,
              "lng": 121.2325
            },
            {
              "order": 2,
              "name": "Dadaocheng & Dihua Street",
              "time": "Matin",
              "info": "Vieux quartier marchand : herboristeries, fruits secs, maisons de thé. MRT Beimen ou Daqiaotou.",
              "address": "迪化街, 台北市大同區",
              "lat": 25.0551,
              "lng": 121.50998
            },
            {
              "order": 3,
              "name": "Temple Longshan",
              "time": "Midi",
              "info": "Temple le plus vivant de Taipei, fidèles et encens toute la journée. Entrée gratuite. MRT Longshan Temple.",
              "address": "艋舺龍山寺, 台北市萬華區",
              "lat": 25.03731,
              "lng": 121.49987
            },
            {
              "order": 4,
              "name": "Bopiliao (rue historique)",
              "time": "Midi",
              "info": "Rue de maisons en brique de l'époque Qing/japonaise, à 3 min du temple. Gratuit.",
              "address": "剝皮寮歷史街區, 台北市萬華區",
              "lat": 25.03684,
              "lng": 121.50216
            },
            {
              "order": 5,
              "name": "Huashan 1914 Creative Park",
              "time": "Après-midi",
              "info": "Ancienne distillerie reconvertie : expos, design, cafés.",
              "address": "華山1914文化創意產業園區, 台北市中正區",
              "lat": 25.04407,
              "lng": 121.52936
            },
            {
              "order": 6,
              "name": "Elephant Mountain (Xiangshan)",
              "time": "Fin d'après-midi",
              "info": "~20 min de marches raides jusqu'au point de vue sur Taipei 101. Y être 30 min avant le coucher du soleil. MRT Xiangshan.",
              "address": "象山步道, 台北市信義區",
              "lat": 25.02525,
              "lng": 121.57926
            },
            {
              "order": 7,
              "name": "Marché de nuit de Raohe",
              "time": "Soir",
              "info": "Hujiao bing (pain au poivre cuit au four tandoor) à l'entrée côté temple Ciyou. MRT Songshan.",
              "address": "饒河街觀光夜市, 台北市松山區",
              "lat": 25.05089,
              "lng": 121.57749
            }
          ],
          "options": []
        },
        {
          "key": "J2",
          "date": "2027-03-08",
          "title": "Pingxi & Jiufen",
          "summary": "Petit train de la vallée de Pingxi, cascade de Shifen, Houtong, puis les lanternes de Jiufen à la nuit tombée. Un lundi : beaucoup moins de monde que le week-end.",
          "sleep": "Taipei",
          "color": "#db2777",
          "stops": [
            {
              "order": 1,
              "name": "Shifen (vieille rue & rails)",
              "time": "Matin",
              "info": "Train TRA Taipei → Ruifang (~45 min) puis ligne Pingxi, pass journée en vente à Ruifang. Le train passe au ras des boutiques.",
              "address": "十分車站, 新北市平溪區",
              "lat": 25.04098,
              "lng": 121.77497
            },
            {
              "order": 2,
              "name": "Cascade de Shifen",
              "time": "Matin",
              "info": "~20 min à pied depuis la gare de Shifen. Gratuit.",
              "address": "十分瀑布, 新北市平溪區",
              "lat": 25.04896,
              "lng": 121.78745
            },
            {
              "order": 3,
              "name": "Jingtong",
              "time": "Fin de matinée",
              "info": "Terminus de la ligne, gare en bois de 1929, plus calme que Shifen.",
              "address": "菁桐車站, 新北市平溪區",
              "lat": 25.02393,
              "lng": 121.7239
            },
            {
              "order": 4,
              "name": "Houtong (village des chats)",
              "time": "Midi",
              "info": "Ancienne cité minière sur le chemin du retour vers Ruifang (~1 h).",
              "address": "猴硐車站, 新北市瑞芳區",
              "lat": 25.08701,
              "lng": 121.82742
            },
            {
              "order": 5,
              "name": "Jiufen Old Street",
              "time": "16h → soir",
              "info": "Bus depuis Ruifang (~15 min). Arriver vers 16h, les lanternes s'allument à la nuit tombée. Retour à Taipei : bus 1062 ou 965 (~1h-1h30). En semaine c'est nettement plus calme. S'il pleut, on peut inverser avec le dimanche 14.",
              "address": "九份老街, 新北市瑞芳區",
              "lat": 25.10981,
              "lng": 121.84522
            }
          ],
          "options": []
        },
        {
          "key": "J3",
          "date": "2027-03-09",
          "title": "TGV pour Tainan, premier soir dans la vieille capitale",
          "summary": "Matinée tranquille à Taipei, TGV vers midi, arrivée à Tainan vers 15h. Temple de Confucius, Shennong Street aux lanternes et marché de nuit de Dadong (ouvert le mardi).",
          "sleep": "Tainan",
          "color": "#b91c1c",
          "stops": [
            {
              "order": 1,
              "name": "Matinée libre à Taipei",
              "time": "Matin",
              "info": "Check-out, on laisse la grosse valise à l'hôtel (vous y revenez le 13) et on part avec un sac pour 4 nuits. Dernier tour à Dihua Street ou Huashan si on ne les a pas faits le 7.",
              "address": "台北車站, 台北市中正區",
              "lat": 25.0478,
              "lng": 121.517
            },
            {
              "order": 2,
              "name": "TGV Taipei → Tainan",
              "time": "~12h30",
              "info": "Environ 1h45 de TGV, puis train navette Shalun de la gare HSR de Tainan à la gare du centre (~25 min). Réduction « early bird » (jusqu'à -35 %) en réservant tôt sur l'appli T Express.",
              "address": "高鐵台南站, 台南市歸仁區",
              "lat": 22.92464,
              "lng": 120.28566
            },
            {
              "order": 3,
              "name": "Hôtel dans West Central District",
              "time": "~15h",
              "info": "Le meilleur quartier pour loger : centre ancien, tout à ~20 min à pied. Peu d'hôtels et plus chers qu'ailleurs en Asie, donc réserver tôt. Idées : Provintia Hotel (déco mid-century), Loku. Tainan (quartier animé), The Retro Tai-Pan (style japonais minimaliste), Laile (maison traditionnelle). Vérifier qu'il y a une fenêtre.",
              "address": "台南市中西區",
              "lat": 22.9935,
              "lng": 120.1985
            },
            {
              "order": 4,
              "name": "Temple de Confucius",
              "time": "Fin d'après-midi",
              "info": "Construit en 1666, le plus ancien de Taïwan. Complexe rouge compact, entrée du site principal gratuite. La rue Fuzhong juste en face pour un premier snack.",
              "address": "臺南孔子廟, 台南市中西區",
              "lat": 22.99053,
              "lng": 120.20404
            },
            {
              "order": 5,
              "name": "Marché de nuit de Dadong",
              "time": "Dîner",
              "info": "Ouvert lundi, mardi et vendredi seulement, donc c'est ce soir. À l'est du centre (taxi/Uber ~10 min). Okonomiyaki, poulet frit taïwanais, boules de patate douce frites.",
              "address": "大東夜市, 台南市東區林森路一段",
              "lat": 22.9825,
              "lng": 120.2265
            },
            {
              "order": 6,
              "name": "Shennong Street & Den of Thieves",
              "time": "Soirée",
              "info": "Rue de l'époque Qing où accostaient les marchands, plus belle la nuit avec les lanternes allumées. Juste à côté, Den of Thieves : bar minuscule caché à l'étage du marché Shuixian. Menu en mandarin, minimum NT$400/pers., cocktail ~NT$380 (essayer gin-pistache).",
              "address": "神農街, 台南市中西區",
              "lat": 22.99757,
              "lng": 120.19655
            }
          ],
          "options": []
        },
        {
          "key": "J4",
          "date": "2027-03-10",
          "title": "Tainan : Anping, musées et street food",
          "summary": "Banyans de l'Anping Tree House dès l'ouverture, fort hollandais, musée d'art et Blueprint l'après-midi, marché de nuit de Wusheng (ouvert le mercredi) puis cocktails.",
          "sleep": "Tainan",
          "color": "#d97706",
          "stops": [
            {
              "order": 1,
              "name": "Soupe de bœuf (petit-déj)",
              "time": "7h",
              "info": "La spécialité du matin à Tainan : bœuf cru saisi dans le bouillon, avec un bol de riz. Les bonnes adresses ferment avant midi. Plan B brunch : Peko Peko (cinnamon roll, réserver le week-end).",
              "address": "阿村第二代牛肉湯, 台南市中西區",
              "lat": 22.99021,
              "lng": 120.19658
            },
            {
              "order": 2,
              "name": "Anping Tree House",
              "time": "8h30",
              "info": "Ancien entrepôt de la maison de commerce Tait & Co. envahi par les racines de banyan, passerelles en hauteur et petit musée. Ouvert 8h30-17h, NT$70. Bus ou Uber depuis le centre (~20 min).",
              "address": "安平樹屋, 台南市安平區",
              "lat": 23.00385,
              "lng": 120.1598
            },
            {
              "order": 3,
              "name": "Anping Fort & vieille rue",
              "time": "Matin",
              "info": "Fort de l'époque hollandaise. La vieille rue d'Anping est très touristique (stands et souvenirs) : on la traverse sans s'attarder, Shennong est plus jolie.",
              "address": "安平古堡, 台南市安平區",
              "lat": 23.00151,
              "lng": 120.16062
            },
            {
              "order": 4,
              "name": "Guohua Street ou Walami (déjeuner)",
              "time": "Midi",
              "info": "Guohua : street food (rouleaux de printemps, danzai noodles). Walami : nouilles sèches ou en soupe au fond d'une ruelle pleine de plantes, menu en chinois, un golden retriever à l'accueil ; prendre les « white lava » dry noodles, attention les wontons sont très épicés.",
              "address": "國華街, 台南市中西區",
              "lat": 22.99655,
              "lng": 120.19854
            },
            {
              "order": 5,
              "name": "Musée d'art de Tainan (bâtiment 2)",
              "time": "Après-midi",
              "info": "Grand bâtiment moderne, expos contemporaines sur plusieurs étages, café Umber. NT$200, mar.-dim. 10h-18h. Prévoir 2-3 h. Parfait s'il pleut. Le bâtiment 1 est un ancien commissariat Art déco.",
              "address": "臺南市美術館二館, 台南市中西區",
              "lat": 22.9905,
              "lng": 120.2012
            },
            {
              "order": 6,
              "name": "Hayashi Department Store",
              "time": "Après-midi",
              "info": "Grand magasin de 1932 restauré, design taïwanais et terrasse sur le toit, à 2 min du musée.",
              "address": "林百貨, 台南市中西區",
              "lat": 22.99179,
              "lng": 120.20252
            },
            {
              "order": 7,
              "name": "Blueprint Culture & Creative Park",
              "time": "Fin d'après-midi",
              "info": "Ancien dortoir de prison reconverti : galeries, ateliers d'argent, de teinture à l'indigo et de céramique, boutique-café Cheer For.",
              "address": "藍晒圖文創園區, 台南市南區西門路一段",
              "lat": 22.9868,
              "lng": 120.1985
            },
            {
              "order": 8,
              "name": "Marché de nuit de Wusheng",
              "time": "Dîner",
              "info": "Ouvert mercredi, vendredi et samedi : c'est ce soir. Au centre. Alternative plus chic : Kira Bistro à Anping (risotto aux huîtres, réserver, espèces uniquement, min. NT$400/pers.).",
              "address": "武聖夜市, 台南市中西區",
              "lat": 23.0006,
              "lng": 120.1913
            },
            {
              "order": 9,
              "name": "Chihkan Tower, puis cocktails",
              "time": "Soirée",
              "info": "Ancien fort hollandais devenu pavillons chinois, joli éclairé le soir. Ensuite un bar (petits, minimum de consommation, réserver) : Chikan Pharmacy Bar, speakeasy dans une ancienne pharmacie aux cocktails autour des odeurs (min. NT$500/pers.), ou Bar Home (velours rouge, cocktails insolites à la câpre ou au chou-fleur).",
              "address": "赤崁樓, 台南市中西區",
              "lat": 22.99748,
              "lng": 120.20254
            }
          ],
          "options": [
            {
              "order": 1,
              "name": "Sicao Green Tunnel (radeau dans la mangrove)",
              "time": "Option matin",
              "info": "À ~20 min de voiture du centre, dans le parc national de Taijiang, près d'Anping. Radeau de bambou sous un tunnel de mangrove, plusieurs circuits : vérifier le parcours avant d'acheter (sur place ou GetYourGuide). Se combine avec Anping.",
              "address": "四草綠色隧道, 台南市安南區",
              "lat": 23.0185,
              "lng": 120.1365
            }
          ]
        },
        {
          "key": "J5",
          "date": "2027-03-11",
          "title": "Petit train forestier jusqu'à Alishan",
          "summary": "Train pour Chiayi tôt le matin, puis le train forestier d'Alishan (n°5, 10h) : 5 h de montée en lacets avec 1 h d'arrêt à Fenqihu pour le fameux bento. Arrivée à 2 200 m vers 15h.",
          "sleep": "Alishan",
          "color": "#15803d",
          "stops": [
            {
              "order": 1,
              "name": "Train Tainan → Chiayi",
              "time": "~8h",
              "info": "Train classique TRA depuis la gare de Tainan (Tze-Chiang ~1h, réservable sur l'appli Taiwan Railway). Ne pas prendre le TGV : la gare HSR de Chiayi est à 14 km du centre. Viser 9h à Chiayi pour avoir de la marge.",
              "address": "台南車站, 台南市東區",
              "lat": 22.9971,
              "lng": 120.2127
            },
            {
              "order": 2,
              "name": "Gare de Chiayi, quai du train forestier",
              "time": "10h00",
              "info": "Train Alishan Express n°5 : Chiayi 10h00 → Alishan 14h56. Le quai est tout au bout de la gare, derrière le bâtiment rouge de la police ferroviaire. Guichet du train forestier dans le bâtiment avant (8h-17h, passeport). Places attribuées automatiquement, pas de restauration à bord, gros bagages confiés au contrôleur. Côté gauche = meilleures vues.",
              "address": "嘉義車站, 嘉義市西區",
              "lat": 23.4791,
              "lng": 120.4413
            },
            {
              "order": 3,
              "name": "Dulishan (la spirale)",
              "time": "~11h30",
              "info": "Le train fait trois tours complets autour de la montagne pour prendre de l'altitude.",
              "address": "獨立山車站, 嘉義縣竹崎鄉",
              "lat": 23.4884,
              "lng": 120.5626
            },
            {
              "order": 4,
              "name": "Fenqihu : arrêt d'1 h",
              "time": "~12h30",
              "info": "Le grand arrêt de la montée. Bento du train (NT$~130, existe en végétarien) dans la vieille rue en pente (~500 m), donut au millet (~NT$30, inclus avec les billets Klook/EasyGo), dépôt de locomotives de 1912. Glace au wasabi et bière au miel pour les curieux.",
              "address": "奮起湖老街, 嘉義縣竹崎鄉",
              "lat": 23.50512,
              "lng": 120.69494
            },
            {
              "order": 5,
              "name": "Erwanping",
              "time": "~14h30",
              "info": "Arrêt de 10 min avec vue sur le Tashan.",
              "address": "二萬平車站, 嘉義縣阿里山鄉",
              "lat": 23.5059,
              "lng": 120.7894
            },
            {
              "order": 6,
              "name": "Arrivée à Alishan + billets du lever de soleil",
              "time": "14h56",
              "info": "Acheter tout de suite à la gare d'Alishan les billets du train de Zhushan pour demain matin (vente 13h30-16h30 la veille, NT$150, ça peut être complet). Entrée du parc incluse avec le billet de train. Consignes à pièces à la gare.",
              "address": "阿里山車站, 嘉義縣阿里山鄉",
              "lat": 23.51,
              "lng": 120.8045
            },
            {
              "order": 7,
              "name": "Premiers cerisiers & coucher de soleil",
              "time": "Fin de journée",
              "info": "Mi-mars = début de la saison des cerisiers autour de la gare. Coucher de soleil depuis la plateforme d'Ogasawara. Il fait froid le soir (proche de 0 °C) : doudoune, et il y a souvent du brouillard.",
              "address": "小笠原山觀景台, 嘉義縣阿里山鄉",
              "lat": 23.50613,
              "lng": 120.8238
            }
          ],
          "options": [
            {
              "order": 1,
              "name": "Plan B si le train n°5 est complet",
              "time": "Option",
              "info": "Train n°1 Chiayi 9h00 → Fenqihu 11h30, puis bus de Fenqihu vers Alishan (7329 vers 12h38 ou 7322 vers 13h53, horaires à revérifier). Ou bus 7322 direct depuis la gare de Chiayi : moins beau, mais plus rapide et plus fréquent.",
              "address": "奮起湖車站, 嘉義縣竹崎鄉",
              "lat": 23.5063,
              "lng": 120.6956
            }
          ]
        },
        {
          "key": "J6",
          "date": "2027-03-12",
          "title": "Alishan : lever de soleil et forêt de géants",
          "summary": "Mer de nuages au lever du soleil à Zhushan, puis la boucle des arbres géants de Zhaoping à Shenmu (étangs des Sœurs, Trois Frères). Après-midi libre : sentier de Tashan, cerisiers.",
          "sleep": "Alishan",
          "color": "#0f766e",
          "stops": [
            {
              "order": 1,
              "name": "Lever de soleil à Zhushan",
              "time": "~5h",
              "info": "Train de 25 min depuis la gare d'Alishan (NT$150), l'heure de départ est affichée la veille (vers 5h en mars). Vue sur le Yushan et la mer de nuages. Très froid : bonnet et gants.",
              "address": "祝山車站, 嘉義縣阿里山鄉",
              "lat": 23.51035,
              "lng": 120.8231
            },
            {
              "order": 2,
              "name": "Petit-déj + train pour Zhaoping",
              "time": "Matin",
              "info": "Retour, petit-déj à l'hôtel, puis petite ligne Alishan → Zhaoping (6 min, NT$100, billets à la gare, rarement complet). Le mercredi, de vieux wagons en cyprès circulent sur cette ligne.",
              "address": "沼平車站, 嘉義縣阿里山鄉",
              "lat": 23.5141,
              "lng": 120.8077
            },
            {
              "order": 3,
              "name": "Étangs des Sœurs",
              "time": "Matin",
              "info": "Sur la boucle à pied de Zhaoping à Shenmu (50 min annoncées, compter le double avec les photos) : sentier de Tashan au départ, puis les étangs des sœurs aînée et cadette, souvent dans la brume.",
              "address": "姊妹潭, 嘉義縣阿里山鄉",
              "lat": 23.51893,
              "lng": 120.81418
            },
            {
              "order": 4,
              "name": "Sentier des arbres géants",
              "time": "Matin",
              "info": "Passerelles entre des cyprès rouges millénaires : les Trois Frères, les Quatre Sœurs, la souche en forme de cochon, le temple Shouzhen, le pont Shenmu.",
              "address": "阿里山巨木群棧道, 嘉義縣阿里山鄉",
              "lat": 23.51674,
              "lng": 120.80961
            },
            {
              "order": 5,
              "name": "Shenmu & cascade",
              "time": "Midi",
              "info": "Fin de la boucle à la gare de Shenmu et la cascade, l'une des « 8 merveilles d'Alishan ». Retour à Alishan par la petite ligne (7 min, NT$100). Dernier train Shenmu → Alishan vers 16h30.",
              "address": "神木車站, 嘉義縣阿里山鄉",
              "lat": 23.5163,
              "lng": 120.8058
            },
            {
              "order": 6,
              "name": "Après-midi libre",
              "time": "Après-midi",
              "info": "Sentier de Tashan pour la vue sur les falaises, ou flâner sous les cerisiers près de la gare. Coucher de soleil à Ogasawara si on ne l'a pas vu la veille.",
              "address": "塔山步道, 嘉義縣阿里山鄉",
              "lat": 23.5115,
              "lng": 120.7985
            }
          ],
          "options": [
            {
              "order": 1,
              "name": "Mianyue Line (randonnée)",
              "time": "Option journée",
              "info": "Ancienne voie ferrée devenue sentier, tunnels et ponts en forêt. Très beau mais il faut un permis à demander à l'avance : à décider avant le départ.",
              "address": "眠月線, 嘉義縣阿里山鄉",
              "lat": 23.525,
              "lng": 120.8175
            }
          ]
        },
        {
          "key": "J7",
          "date": "2027-03-13",
          "title": "Descente, riz à la dinde à Chiayi, retour à Taipei",
          "summary": "Bus d'Alishan à Chiayi en matinée, déjeuner de riz à la dinde (la spécialité de Chiayi), navette gratuite jusqu'au TGV, Taipei en fin d'après-midi.",
          "sleep": "Taipei",
          "color": "#7c3aed",
          "stops": [
            {
              "order": 1,
              "name": "2e lever de soleil (facultatif)",
              "time": "~5h",
              "info": "Si le premier était bouché : de nouveau Zhushan (billets la veille), sinon on dort.",
              "address": "祝山車站, 嘉義縣阿里山鄉",
              "lat": 23.51035,
              "lng": 120.8231
            },
            {
              "order": 2,
              "name": "Bus Alishan → gare de Chiayi",
              "time": "~9h-10h",
              "info": "Départs observés : 7302 à 9h00, 7322 vers 9h58 (puis 14h58, 17h00), à revérifier sur place. Environ 2h30 de route. Les groupes de voyages organisés montent en premier : arriver tôt. Alternative directe : bus 7329 jusqu'à la gare TGV de Chiayi.",
              "address": "阿里山轉運站, 嘉義縣阿里山鄉",
              "lat": 23.51007,
              "lng": 120.80426
            },
            {
              "order": 3,
              "name": "Riz à la dinde (火雞肉飯)",
              "time": "Déjeuner",
              "info": "La spécialité de Chiayi, ~NT$30 le bol. Deux adresses face à face : A-Lou Shi (阿樓師, version traditionnelle) et A-Hong Shi (阿宏師, plus moderne). Le marché de nuit de la rue Wenhua est juste à côté. Consignes à bagages à la gare de Chiayi si besoin.",
              "address": "文化路夜市, 嘉義市東區",
              "lat": 23.4802,
              "lng": 120.4501
            },
            {
              "order": 4,
              "name": "Navette 7211 → gare TGV de Chiayi",
              "time": "Début d'après-midi",
              "info": "Navette gratuite sur présentation du billet TGV, toutes les 20-30 min, ~20 min. Elle part de l'arrière de la gare de Chiayi. Demander au chauffeur pour confirmer.",
              "address": "高鐵嘉義站, 嘉義縣太保市",
              "lat": 23.45925,
              "lng": 120.32282
            },
            {
              "order": 5,
              "name": "TGV Chiayi → Taipei",
              "time": "Après-midi",
              "info": "Environ 1h20-1h30. Retour au même hôtel qu'au début, on récupère la valise.",
              "address": "台北車站, 台北市中正區",
              "lat": 25.0478,
              "lng": 121.517
            },
            {
              "order": 6,
              "name": "Marché de nuit de Ningxia",
              "time": "Soir",
              "info": "Petit marché très orienté nourriture, plus local que Shilin. Omelette aux huîtres, boules de taro. Soirée tranquille après une longue journée.",
              "address": "寧夏夜市, 台北市大同區",
              "lat": 25.05668,
              "lng": 121.51536
            }
          ],
          "options": []
        },
        {
          "key": "J8",
          "date": "2027-03-14",
          "title": "Dimanche libre à Taipei",
          "summary": "Journée entière sans transport : sources chaudes de Beitou ou thé à Maokong, ce qu'on n'a pas eu le temps de voir, dernier marché de nuit.",
          "sleep": "Taipei",
          "color": "#0891b2",
          "stops": [
            {
              "order": 1,
              "name": "Beitou Thermal Valley",
              "time": "Après-midi",
              "info": "Lac thermal fumant, gratuit (fermé le lundi). MRT Xinbeitou.",
              "address": "北投地熱谷, 台北市北投區",
              "lat": 25.13789,
              "lng": 121.51189
            },
            {
              "order": 2,
              "name": "Bain thermal à Beitou",
              "time": "Après-midi",
              "info": "Musée des sources chaudes (gratuit, fermé le lundi) puis bain public Millennium Hot Spring ou onsen privé dans un hôtel (réservation à l'heure).",
              "address": "北投溫泉博物館, 台北市北投區",
              "lat": 25.13657,
              "lng": 121.50715
            },
            {
              "order": 3,
              "name": "Maokong (alternative à Beitou)",
              "time": "Après-midi",
              "info": "Téléphérique depuis le zoo de Taipei au-dessus des collines, maisons de thé avec vue sur la ville au coucher du soleil. Fermé certains lundis pour maintenance, vérifier.",
              "address": "貓空纜車貓空站, 台北市文山區",
              "lat": 24.99595,
              "lng": 121.57633
            },
            {
              "order": 4,
              "name": "Musée national du Palais",
              "time": "Option pluie",
              "info": "Une des plus grandes collections d'art chinois au monde. Bonne option s'il pleut.",
              "address": "國立故宮博物院, 台北市士林區",
              "lat": 25.1024,
              "lng": 121.5485
            },
            {
              "order": 5,
              "name": "Marché de nuit de Shilin ou Raohe",
              "time": "Soir",
              "info": "Shilin est le plus grand (et le plus touristique) ; sinon retour à Raohe si on a aimé le premier soir.",
              "address": "士林夜市, 台北市士林區",
              "lat": 25.088,
              "lng": 121.5241
            }
          ],
          "options": []
        },
        {
          "key": "J9",
          "date": "2027-03-15",
          "title": "Vol pour Chengdu",
          "summary": "EVA Air Taipei Taoyuan 14h20 → Chengdu 18h05 (pas encore réservé). Bagages à déposer à l'enregistrement en ville A1 de Taipei Main Station avant 11h20, puis MRT express (~35 min).",
          "color": "#64748b",
          "center": [
            25.0777,
            121.2325
          ],
          "stops": [],
          "options": []
        }
      ],
      "legs": [
        {
          "day": "J2",
          "optional": false,
          "label": "Train Taipei → Ruifang → Shifen",
          "mode": "train",
          "info": "TRA jusqu'à Ruifang (~45 min), puis ligne Pingxi.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8C%97%E8%BB%8A%E7%AB%99&destination=%E5%8D%81%E5%88%86%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              25.0478,
              121.517
            ],
            [
              25.0617,
              121.6487
            ],
            [
              25.1088,
              121.806
            ],
            [
              25.0873,
              121.8273
            ],
            [
              25.041,
              121.7752
            ]
          ]
        },
        {
          "day": "J2",
          "optional": false,
          "label": "Bus Jiufen → Taipei",
          "mode": "bus",
          "info": "Bus 1062 ou 965, ~1h-1h30. Files d'attente le soir.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E4%B9%9D%E4%BB%BD%E8%80%81%E8%A1%97&destination=%E6%8D%B7%E9%81%8B%E5%BF%A0%E5%AD%9D%E5%BE%A9%E8%88%88%E7%AB%99&travelmode=transit",
          "path": [
            [
              25.1097,
              121.8443
            ],
            [
              25.0835,
              121.7397
            ],
            [
              25.052,
              121.544
            ]
          ]
        },
        {
          "day": "J3",
          "optional": false,
          "label": "TGV Taipei → Tainan + navette Shalun",
          "mode": "hsr",
          "info": "TGV ~1h45, puis train Shalun jusqu'à la gare de Tainan (~25 min).",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8C%97%E8%BB%8A%E7%AB%99&destination=%E5%8F%B0%E5%8D%97%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              25.0478,
              121.517
            ],
            [
              25.0129,
              121.215
            ],
            [
              24.8081,
              121.0402
            ],
            [
              24.6055,
              120.8255
            ],
            [
              24.1121,
              120.6159
            ],
            [
              23.874,
              120.574
            ],
            [
              23.736,
              120.416
            ],
            [
              23.4594,
              120.3233
            ],
            [
              22.925,
              120.2856
            ],
            [
              22.9971,
              120.2127
            ]
          ]
        },
        {
          "day": "J5",
          "optional": false,
          "label": "Train TRA Tainan → Chiayi",
          "mode": "train",
          "info": "Tze-Chiang ~1h. Partir vers 8h.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8D%97%E8%BB%8A%E7%AB%99&destination=%E5%98%89%E7%BE%A9%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              22.9971,
              120.2127
            ],
            [
              23.133,
              120.297
            ],
            [
              23.307,
              120.317
            ],
            [
              23.4791,
              120.4413
            ]
          ]
        },
        {
          "day": "J5",
          "optional": false,
          "label": "Train forestier Chiayi → Fenqihu → Alishan",
          "mode": "train",
          "info": "Train n°5 : 10h00 → 14h56, arrêt d'1 h à Fenqihu. Tracé indicatif.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%98%89%E7%BE%A9%E8%BB%8A%E7%AB%99&destination=%E9%98%BF%E9%87%8C%E5%B1%B1%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              23.4791,
              120.4413
            ],
            [
              23.4884,
              120.5626
            ],
            [
              23.48,
              120.61
            ],
            [
              23.5063,
              120.6956
            ],
            [
              23.5059,
              120.7894
            ],
            [
              23.51,
              120.8045
            ]
          ]
        },
        {
          "day": "J7",
          "optional": false,
          "label": "Bus Alishan → gare de Chiayi",
          "mode": "bus",
          "info": "7302 (9h00) ou 7322 (~9h58), ~2h30. Tracé indicatif.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E9%98%BF%E9%87%8C%E5%B1%B1%E8%BD%89%E9%81%8B%E7%AB%99&destination=%E5%98%89%E7%BE%A9%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              23.51007,
              120.80426
            ],
            [
              23.49,
              120.73
            ],
            [
              23.47,
              120.62
            ],
            [
              23.46,
              120.52
            ],
            [
              23.4791,
              120.4413
            ]
          ]
        },
        {
          "day": "J7",
          "optional": false,
          "label": "Navette 7211 + TGV Chiayi → Taipei",
          "mode": "hsr",
          "info": "Navette gratuite ~20 min, TGV ~1h20-1h30.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%98%89%E7%BE%A9%E8%BB%8A%E7%AB%99&destination=%E5%8F%B0%E5%8C%97%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              23.4791,
              120.4413
            ],
            [
              23.4594,
              120.3233
            ],
            [
              23.736,
              120.416
            ],
            [
              23.874,
              120.574
            ],
            [
              24.1121,
              120.6159
            ],
            [
              24.6055,
              120.8255
            ],
            [
              24.8081,
              121.0402
            ],
            [
              25.0129,
              121.215
            ],
            [
              25.0478,
              121.517
            ]
          ]
        }
      ],
      "nights": [
        [
          "Taipei",
          2
        ],
        [
          "Tainan",
          2
        ],
        [
          "Alishan",
          2
        ],
        [
          "Taipei",
          2
        ]
      ],
      "bookings": [
        {
          "id": "flight-out",
          "what": "Vol Paris → Taipei, EVA Air BR88 (6 mars 11h20)",
          "when": "Réservé",
          "where": "EVA Air",
          "booked": true
        },
        {
          "id": "flight-ctu",
          "what": "Vol Taipei → Chengdu, EVA Air (lun. 15 mars 14h20)",
          "when": "À décider avec Chloé",
          "where": "EVA Air"
        },
        {
          "id": "taipei-hotel",
          "what": "Hôtel Taipei, nuits du 7, 8, 13 et 14 (même hôtel, bagagerie du 9 au 13, check-in tôt le 7)",
          "when": "Dès que possible",
          "where": "Booking / hôtel"
        },
        {
          "id": "alishan-hotel",
          "what": "Hôtel dans le parc d'Alishan, nuits du 11 et 12",
          "when": "Très tôt : peu d'hôtels et saison des cerisiers",
          "where": "Booking / sites des hôtels"
        },
        {
          "id": "forest",
          "what": "Train forestier n°5 Chiayi 10h00 → Alishan (jeu. 11 mars)",
          "when": "Klook / Trip.com / EasyGo : ventes ~60 j avant (vers le 10 janv.). Site officiel : 14 j avant à 6h heure de Taïwan (24 févr. 23h, heure de Paris), part en quelques secondes",
          "where": "Klook, Trip.com, Alishan EasyGo ou afrts.forest.gov.tw"
        },
        {
          "id": "tainan-hotel",
          "what": "Hôtel à Tainan (West Central District), nuits du 9 et 10",
          "when": "Tôt, peu de choix",
          "where": "Booking"
        },
        {
          "id": "hsr1",
          "what": "TGV Taipei → Tainan (mar. 9 mars, ~12h30)",
          "when": "Ouverture ~28 jours avant, tarifs early bird",
          "where": "thsrc.com.tw / appli T Express"
        },
        {
          "id": "tra",
          "what": "Train TRA Tainan → Chiayi (jeu. 11, ~8h)",
          "when": "Quelques jours avant",
          "where": "Appli Taiwan Railway"
        },
        {
          "id": "zhushan",
          "what": "Train du lever de soleil Zhushan (ven. 12)",
          "when": "Sur place, le 11 entre 13h30 et 16h30",
          "where": "Gare d'Alishan"
        },
        {
          "id": "hsr2",
          "what": "TGV Chiayi → Taipei (sam. 13, début d'après-midi)",
          "when": "Ouverture ~28 jours avant",
          "where": "thsrc.com.tw / appli T Express"
        },
        {
          "id": "mianyue",
          "what": "Option : permis pour la randonnée Mianyue Line",
          "when": "À l'avance si on la fait",
          "where": "Site du parc d'Alishan"
        }
      ]
    },
    {
      "id": "cn",
      "name": "Chine",
      "flag": "🇨🇳",
      "status": "soon",
      "from": "2027-03-15",
      "to": "2027-03-26",
      "summary": "Chengdu (avec une journée à Chongqing), Guilin/Yangshuo… à venir."
    },
    {
      "id": "hk",
      "name": "Hong Kong",
      "flag": "🇭🇰",
      "status": "soon",
      "from": "2027-03-26",
      "to": "2027-03-29",
      "summary": "Hong Kong / Shenzhen, puis vol retour EVA Air vers Paris."
    }
  ]
};
