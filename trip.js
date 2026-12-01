// Données du voyage. Pour ajouter la Chine : remplir le pays "cn" sur le modèle de "tw" (days, legs, nights, bookings) et passer status à "planned".
window.TRIP = {
 "title": "Asie 2027",
 "subtitle": "Taïwan · Chine · Hong Kong",
 "departure": "2027-03-06",
 "returnDate": "2027-03-29",
 "note": "Vols : Paris → Taipei EVA Air BR88 (sam. 6 mars 11h20 → dim. 7 mars 7h20). Le reste des dates est à confirmer. Tout se modifie dans trip.js.",
 "countries": [
  {
   "id": "tw",
   "name": "Taïwan",
   "flag": "🇹🇼",
   "status": "planned",
   "from": "2027-03-07",
   "to": "2027-03-14",
   "days": [
    {
     "key": "J0",
     "date": "2027-03-06",
     "title": "Départ de Paris",
     "summary": "Vol EVA Air BR88, Paris CDG 11h20 → Taipei Taoyuan le lendemain à 7h20 (13 h de vol). Nuit dans l'avion.",
     "sleep": null,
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
     "title": "Lac Sun Moon",
     "summary": "TGV + bus jusqu'au lac. Vélo au ras de l'eau, bateau entre les embarcadères, pagode Ci'en au coucher du soleil.",
     "sleep": "Lac Sun Moon",
     "color": "#0891b2",
     "stops": [
      {
       "order": 1,
       "name": "Shuishe (village & embarcadère)",
       "time": "Arrivée ~11h",
       "info": "TGV Taipei → Taichung (~1h), puis bus 6670 depuis la gare HSR de Taichung (~1h40). Partir vers 7h30. Déposer les sacs à l'hôtel, acheter le pass bateau à la journée.",
       "address": "水社碼頭, 南投縣魚池鄉",
       "lat": 23.86453,
       "lng": 120.91177
      },
      {
       "order": 2,
       "name": "Piste cyclable de Xiangshan",
       "time": "Midi",
       "info": "Location de vélo à Shuishe (Giant). Piste sur pilotis au ras de l'eau jusqu'au centre visiteurs de Xiangshan (architecture de Norihiko Dan).",
       "address": "向山遊客中心, 南投縣魚池鄉",
       "lat": 23.85203,
       "lng": 120.90225
      },
      {
       "order": 3,
       "name": "Temple Xuanguang",
       "time": "Après-midi",
       "info": "Arrêt bateau. Goûter les œufs au thé vendus à l'embarcadère, une institution.",
       "address": "玄光寺, 南投縣魚池鄉",
       "lat": 23.8521,
       "lng": 120.9136
      },
      {
       "order": 4,
       "name": "Ita Thao",
       "time": "Après-midi",
       "info": "Village du peuple Thao, rue de snacks. Téléphérique vers le Formosan Aboriginal Culture Village (option).",
       "address": "伊達邵碼頭, 南投縣魚池鄉",
       "lat": 23.84974,
       "lng": 120.92967
      },
      {
       "order": 5,
       "name": "Pagode Ci'en",
       "time": "Fin de journée",
       "info": "Montée ~15 min dans la forêt, vue sur tout le lac. Accès en taxi/scooter ou bus circulaire du lac. Le lendemain, profiter du lac au lever du jour avant le bus de 8h.",
       "address": "慈恩塔, 南投縣魚池鄉",
       "lat": 23.84203,
       "lng": 120.92084
      }
     ],
     "options": []
    },
    {
     "key": "J3",
     "date": "2027-03-09",
     "title": "Route de montagne vers Alishan",
     "summary": "Bus 6739 par la route centrale, puis forêt de cyprès millénaires dans la brume et coucher de soleil à 2 488 m.",
     "sleep": "Alishan",
     "color": "#15803d",
     "stops": [
      {
       "order": 1,
       "name": "Bus 6739 lac Sun Moon → Alishan",
       "time": "8h00",
       "info": "Seul transport en commun direct, un seul départ en semaine, à 8h. RÉSERVATION OBLIGATOIRE. ~3h40 par la route de montagne (Tataka, vues sur le Yushan). Horaires : https://www.taiwantrip.com.tw/Frontend/Route/Select_p?RouteID=R0099",
       "address": "水社遊客中心, 南投縣魚池鄉",
       "lat": 23.8662,
       "lng": 120.9113
      },
      {
       "order": 2,
       "name": "Alishan Forest Recreation Area",
       "time": "~12h",
       "info": "Entrée du parc payante. Dormir dans l'enceinte du parc (hôtels près de la gare d'Alishan) pour le lever de soleil.",
       "address": "阿里山國家森林遊樂區, 嘉義縣阿里山鄉",
       "lat": 23.51095,
       "lng": 120.8035
      },
      {
       "order": 3,
       "name": "Sentier des arbres géants",
       "time": "Après-midi",
       "info": "Passerelles en bois entre des cyprès millénaires, souvent dans la brume l'après-midi.",
       "address": "阿里山巨木群棧道, 嘉義縣阿里山鄉",
       "lat": 23.51674,
       "lng": 120.80961
      },
      {
       "order": 4,
       "name": "Étangs des Sœurs",
       "time": "Après-midi",
       "info": "Deux petits étangs en forêt sur la boucle de balade, ~1h30-2h pour l'ensemble.",
       "address": "姊妹潭, 嘉義縣阿里山鄉",
       "lat": 23.51893,
       "lng": 120.81418
      },
      {
       "order": 5,
       "name": "Ogasawara (point de vue)",
       "time": "Coucher de soleil",
       "info": "Plateforme panoramique à 2 488 m, mer de nuages. Proche de 0 °C le soir en mars : doudoune.",
       "address": "小笠原山觀景台, 嘉義縣阿里山鄉",
       "lat": 23.50613,
       "lng": 120.8238
      }
     ],
     "options": []
    },
    {
     "key": "J4",
     "date": "2027-03-10",
     "title": "Lever de soleil, Fenqihu & descente vers Tainan",
     "summary": "Mer de nuages à Zhushan, bus jusqu'au village de montagne de Fenqihu (vieille rue, bento), petit train forestier l'après-midi jusqu'à Chiayi, puis TGV pour Tainan.",
     "sleep": "Tainan",
     "color": "#65a30d",
     "stops": [
      {
       "order": 1,
       "name": "Zhushan (lever de soleil)",
       "time": "Avant l'aube",
       "info": "Train du lever de soleil depuis la gare d'Alishan ; horaire fixé la veille, billets en vente la veille au soir à la gare.",
       "address": "祝山車站, 嘉義縣阿里山鄉",
       "lat": 23.51035,
       "lng": 120.8231
      },
      {
       "order": 2,
       "name": "Bus Alishan → Fenqihu",
       "time": "9h10",
       "info": "Bus 7322D (la version D passe par Fenqihu), départ d'Alishan vers 9h10, arrivée à Fenqihu vers 10h. Réservable puisqu'il part d'Alishan. Horaires à revérifier quelques semaines avant.",
       "address": "阿里山轉運站",
       "lat": 23.51007,
       "lng": 120.80426
      },
      {
       "order": 3,
       "name": "Fenqihu",
       "time": "10h → 13h30",
       "info": "Vieux village de montagne : vieille rue couverte, bento du train en boîte métal (spécialité), dépôt des locomotives, balade dans la forêt de bambous et de cryptomérias.",
       "address": "奮起湖老街, 嘉義縣竹崎鄉",
       "lat": 23.50512,
       "lng": 120.69494
      },
      {
       "order": 4,
       "name": "Train forestier Fenqihu → Chiayi",
       "time": "13h29 ou 14h31",
       "info": "Environ 2h20 de descente en lacets. Billets en ligne (section Chiayi–Fenqihu) dès l'ouverture des ventes, ils partent vite. Plan B : bus Fenqihu → Chiayi.",
       "address": "奮起湖車站",
       "lat": 23.5063,
       "lng": 120.6956
      },
      {
       "order": 5,
       "name": "Chiayi → Tainan (TGV)",
       "time": "Fin d'après-midi",
       "info": "La gare HSR de Chiayi est loin du centre : BRT ou taxi depuis la gare de Chiayi (~30 min), TGV → Tainan (~20 min), puis navette Shalun → gare de Tainan centre (~25 min). Arrivée vers 18h-19h.",
       "address": "高鐵嘉義站, 嘉義縣太保市",
       "lat": 23.45925,
       "lng": 120.32282
      },
      {
       "order": 6,
       "name": "Marché de nuit Wusheng",
       "time": "Soir",
       "info": "Mercredi = jour du marché Wusheng (ouvert mer. et sam.). Les marchés de Tainan tournent : Garden (jeu., sam., dim.), Dadong (lun., mar., ven.). À revérifier sur place.",
       "address": "武聖夜市, 台南市中西區",
       "lat": 23.0006,
       "lng": 120.1913
      }
     ],
     "options": []
    },
    {
     "key": "J5",
     "date": "2027-03-11",
     "title": "Tainan, capitale de la street food",
     "summary": "Soupe de bœuf au réveil, temples, Hayashi, Anping et ses banyans, Shennong Street à la lueur des lanternes.",
     "sleep": "Tainan",
     "color": "#b91c1c",
     "stops": [
      {
       "order": 1,
       "name": "Soupe de bœuf (petit-déj)",
       "time": "7h",
       "info": "Spécialité de Tainan : bœuf cru saisi au bouillon, avec riz. Les meilleures adresses ouvrent très tôt et ferment avant midi.",
       "address": "阿村第二代牛肉湯, 台南市中西區",
       "lat": 22.99021,
       "lng": 120.19658
      },
      {
       "order": 2,
       "name": "Temple de Confucius",
       "time": "Matin",
       "info": "Le plus ancien temple confucéen de Taïwan, jardins calmes. La rue Fuzhong en face pour les snacks.",
       "address": "臺南孔子廟, 台南市中西區",
       "lat": 22.99053,
       "lng": 120.20404
      },
      {
       "order": 3,
       "name": "Hayashi Department Store",
       "time": "Matin",
       "info": "Grand magasin de 1932 restauré, design taïwanais, terrasse sur le toit.",
       "address": "林百貨, 台南市中西區",
       "lat": 22.99179,
       "lng": 120.20252
      },
      {
       "order": 4,
       "name": "Chihkan Tower",
       "time": "Midi",
       "info": "Ancien fort hollandais devenu pavillons chinois.",
       "address": "赤崁樓, 台南市中西區",
       "lat": 22.99748,
       "lng": 120.20254
      },
      {
       "order": 5,
       "name": "Guohua Street (déjeuner)",
       "time": "Déjeuner",
       "info": "Rue de street food : rouleaux de printemps, danzai noodles, gâteau de riz. Grignoter plutôt qu'un vrai repas.",
       "address": "國華街, 台南市中西區",
       "lat": 22.99655,
       "lng": 120.19854
      },
      {
       "order": 6,
       "name": "Anping Tree House",
       "time": "Après-midi",
       "info": "Entrepôt colonial avalé par les banyans. Bus ou taxi depuis le centre (~20 min).",
       "address": "安平樹屋, 台南市安平區",
       "lat": 23.00385,
       "lng": 120.1598
      },
      {
       "order": 7,
       "name": "Anping Old Fort & vieilles ruelles",
       "time": "Après-midi",
       "info": "Fort Zeelandia et ruelles d'Anping, biscuits aux crevettes et tofu pudding.",
       "address": "安平古堡, 台南市安平區",
       "lat": 23.00151,
       "lng": 120.16062
      },
      {
       "order": 8,
       "name": "Shennong Street",
       "time": "Soir",
       "info": "Rue ancienne éclairée de lanternes le soir, bars et petites boutiques. Dîner dans le coin. Jeudi soir : le grand marché de nuit Garden (花園夜市) est ouvert, à 10 min en taxi.",
       "address": "神農街, 台南市中西區",
       "lat": 22.99757,
       "lng": 120.19655
      }
     ],
     "options": []
    },
    {
     "key": "J6",
     "date": "2027-03-12",
     "title": "Retour à Taipei & sources chaudes",
     "summary": "TGV en fin de matinée, après-midi aux sources chaudes de Beitou (ou thé à Maokong), marché de nuit de Ningxia.",
     "sleep": "Taipei",
     "color": "#7c3aed",
     "stops": [
      {
       "order": 1,
       "name": "TGV Tainan → Taipei",
       "time": "Fin de matinée",
       "info": "Navette train Shalun gare de Tainan → gare HSR (~25 min), puis TGV → Taipei (~1h45). Réserver sur thsrc.com.tw ou appli T Express. Option : passer par Kaohsiung le matin (voir repères Option).",
       "address": "高鐵台南站, 台南市歸仁區",
       "lat": 22.92464,
       "lng": 120.28566
      },
      {
       "order": 2,
       "name": "Beitou Thermal Valley",
       "time": "Après-midi",
       "info": "Lac thermal fumant, gratuit (fermé le lundi). MRT Xinbeitou.",
       "address": "北投地熱谷, 台北市北投區",
       "lat": 25.13789,
       "lng": 121.51189
      },
      {
       "order": 3,
       "name": "Bain thermal à Beitou",
       "time": "Après-midi",
       "info": "Musée des sources chaudes (gratuit, fermé le lundi) puis bain public Millennium Hot Spring ou onsen privé dans un hôtel (réservation à l'heure).",
       "address": "北投溫泉博物館, 台北市北投區",
       "lat": 25.13657,
       "lng": 121.50715
      },
      {
       "order": 4,
       "name": "Maokong (alternative à Beitou)",
       "time": "Après-midi",
       "info": "Téléphérique depuis le zoo de Taipei au-dessus des collines, maisons de thé avec vue sur la ville au coucher du soleil. Fermé certains lundis pour maintenance, vérifier.",
       "address": "貓空纜車貓空站, 台北市文山區",
       "lat": 24.99595,
       "lng": 121.57633
      },
      {
       "order": 5,
       "name": "Marché de nuit de Ningxia",
       "time": "Soir",
       "info": "Petit marché très orienté nourriture, plus local que Shilin. Omelette aux huîtres, taro balls.",
       "address": "寧夏夜市, 台北市大同區",
       "lat": 25.05668,
       "lng": 121.51536
      }
     ],
     "options": [
      {
       "order": 1,
       "name": "Pier-2 Art Center (Kaohsiung)",
       "time": "Option matin J6",
       "info": "Train TRA Tainan → Kaohsiung (~35 min). Entrepôts portuaires, street art, vélo sur les quais. Bagages en consigne à la gare. Ensuite TGV depuis Zuoying → Taipei. Coûte l'après-midi à Taipei.",
       "address": "駁二藝術特區, 高雄市鹽埕區",
       "lat": 22.61998,
       "lng": 120.28153
      },
      {
       "order": 2,
       "name": "Île de Cijin (Kaohsiung)",
       "time": "Option midi J6",
       "info": "Ferry depuis Gushan (~5-10 min). Fruits de mer, phare et plage.",
       "address": "旗津渡輪站, 高雄市旗津區",
       "lat": 22.61407,
       "lng": 120.26967
      }
     ]
    },
    {
     "key": "J7",
     "date": "2027-03-13",
     "title": "Pingxi & Jiufen",
     "summary": "Petit train de montagne, cascade de Shifen, Houtong, puis les lanternes de Jiufen à la tombée de la nuit.",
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
       "info": "Bus depuis Ruifang (~15 min). Arriver vers 16h, lanternes à la nuit tombée. Retour Taipei : bus 1062 ou 965 (~1h-1h30). Samedi = beaucoup de monde : arriver tôt à Shifen, et à Jiufen plutôt après 17h. Si pluie : inverser avec J1.",
       "address": "九份老街, 新北市瑞芳區",
       "lat": 25.10981,
       "lng": 121.84522
      }
     ],
     "options": []
    },
    {
     "key": "J8",
     "date": "2027-03-14",
     "title": "Vol pour Chengdu",
     "summary": "Direction la Chine : Chengdu, Chongqing, Guilin/Yangshuo puis Hong Kong. Programme à venir.",
     "sleep": null,
     "color": "#64748b",
     "stops": [],
     "center": [
      25.0777,
      121.2325
     ]
    }
   ],
   "legs": [
    {
     "day": "J2",
     "optional": false,
     "label": "TGV Taipei → Taichung",
     "mode": "hsr",
     "info": "~1h. Rester à la gare HSR de Taichung pour le bus 6670.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8C%97%E8%BB%8A%E7%AB%99&destination=%E9%AB%98%E9%90%B5%E5%8F%B0%E4%B8%AD%E7%AB%99&travelmode=transit",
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
      ]
     ]
    },
    {
     "day": "J2",
     "optional": false,
     "label": "Bus 6670 Taichung HSR → Lac Sun Moon",
     "mode": "bus",
     "info": "~1h40, environ toutes les heures. Tracé indicatif.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E9%AB%98%E9%90%B5%E5%8F%B0%E4%B8%AD%E7%AB%99&destination=%E6%97%A5%E6%9C%88%E6%BD%AD%E6%B0%B4%E7%A4%BE%E9%81%8A%E5%AE%A2%E4%B8%AD%E5%BF%83&travelmode=transit",
     "path": [
      [
       24.1121,
       120.6159
      ],
      [
       23.978,
       120.695
      ],
      [
       23.965,
       120.945
      ],
      [
       23.905,
       120.933
      ],
      [
       23.8662,
       120.9113
      ]
     ]
    },
    {
     "day": "J3",
     "optional": false,
     "label": "Bus 6739 Lac Sun Moon → Alishan",
     "mode": "bus",
     "info": "1 départ/jour à 8h (+8h30 week-end), réservation obligatoire, ~3h40. Tracé indicatif.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E6%97%A5%E6%9C%88%E6%BD%AD%E6%B0%B4%E7%A4%BE%E9%81%8A%E5%AE%A2%E4%B8%AD%E5%BF%83&destination=%E9%98%BF%E9%87%8C%E5%B1%B1%E8%BD%89%E9%81%8B%E7%AB%99&travelmode=transit",
     "path": [
      [
       23.8662,
       120.9113
      ],
      [
       23.825,
       120.895
      ],
      [
       23.7,
       120.855
      ],
      [
       23.57,
       120.88
      ],
      [
       23.488,
       120.886
      ],
      [
       23.473,
       120.838
      ],
      [
       23.5108,
       120.8045
      ]
     ]
    },
    {
     "day": "J4",
     "optional": false,
     "label": "Bus 7322D Alishan → Fenqihu",
     "mode": "bus",
     "info": "~50 min, départ vers 9h10. Tracé indicatif.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E9%98%BF%E9%87%8C%E5%B1%B1%E8%BD%89%E9%81%8B%E7%AB%99&destination=%E5%A5%AE%E8%B5%B7%E6%B9%96%E8%BB%8A%E7%AB%99&travelmode=transit",
     "path": [
      [
       23.5101,
       120.8043
      ],
      [
       23.5,
       120.77
      ],
      [
       23.49,
       120.73
      ],
      [
       23.5063,
       120.6956
      ]
     ]
    },
    {
     "day": "J4",
     "optional": false,
     "label": "Train forestier Fenqihu → Chiayi",
     "mode": "train",
     "info": "~2h20, départs vers 13h29 et 14h31. Tracé indicatif.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%A5%AE%E8%B5%B7%E6%B9%96%E8%BB%8A%E7%AB%99&destination=%E5%98%89%E7%BE%A9%E7%81%AB%E8%BB%8A%E7%AB%99&travelmode=transit",
     "path": [
      [
       23.5063,
       120.6956
      ],
      [
       23.48,
       120.61
      ],
      [
       23.49,
       120.53
      ],
      [
       23.4791,
       120.4413
      ]
     ]
    },
    {
     "day": "J4",
     "optional": false,
     "label": "Chiayi → Tainan (BRT + TGV + navette)",
     "mode": "hsr",
     "info": "BRT/taxi vers la gare HSR (~30 min), TGV ~20 min, navette Shalun jusqu'au centre (~25 min).",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%98%89%E7%BE%A9%E7%81%AB%E8%BB%8A%E7%AB%99&destination=%E5%8F%B0%E5%8D%97%E7%81%AB%E8%BB%8A%E7%AB%99&travelmode=transit",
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
     "day": "J6",
     "optional": false,
     "label": "Navette + TGV Tainan → Taipei",
     "mode": "hsr",
     "info": "Navette Shalun ~25 min, TGV ~1h45.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8D%97%E7%81%AB%E8%BB%8A%E7%AB%99&destination=%E5%8F%B0%E5%8C%97%E8%BB%8A%E7%AB%99&travelmode=transit",
     "path": [
      [
       22.9971,
       120.2127
      ],
      [
       22.925,
       120.2856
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
    },
    {
     "day": "J6",
     "optional": true,
     "label": "Train Tainan → Kaohsiung",
     "mode": "train",
     "info": "TRA ~35 min, puis TGV depuis Zuoying pour Taipei.",
     "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8D%97%E7%81%AB%E8%BB%8A%E7%AB%99&destination=%E9%AB%98%E9%9B%84%E8%BB%8A%E7%AB%99&travelmode=transit",
     "path": [
      [
       22.9971,
       120.2127
      ],
      [
       22.8,
       120.26
      ],
      [
       22.6394,
       120.3025
      ]
     ]
    },
    {
     "day": "J7",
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
     "day": "J7",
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
    }
   ],
   "nights": [
    [
     "Taipei",
     1
    ],
    [
     "Lac Sun Moon",
     1
    ],
    [
     "Alishan",
     1
    ],
    [
     "Tainan",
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
     "id": "hotel-arrival",
     "what": "Hôtel Taipei : check-in anticipé le 7 au matin (ou nuit du 6 réservée)",
     "when": "À demander à la réservation",
     "where": "Hôtel"
    },
    {
     "id": "hsr1",
     "what": "TGV Taipei → Taichung (J2)",
     "when": "Ouverture ~28 jours avant",
     "where": "thsrc.com.tw / appli T Express"
    },
    {
     "id": "bus6739",
     "what": "Bus 6739 lac Sun Moon → Alishan (J3, 8h)",
     "when": "Dès que possible, places limitées",
     "where": "taiwantrip.com.tw"
    },
    {
     "id": "alishan-hotel",
     "what": "Hôtel dans le parc d'Alishan (J3)",
     "when": "Tôt, peu d'hôtels sur place",
     "where": "Booking / sites des hôtels"
    },
    {
     "id": "bus7322",
     "what": "Bus 7322D Alishan → Fenqihu (J4, ~9h10)",
     "when": "Réservable car il part d'Alishan",
     "where": "Taiwan Tourist Shuttle"
    },
    {
     "id": "forest",
     "what": "Train forestier Fenqihu → Chiayi (J4, 13h29 ou 14h31)",
     "when": "Dès l'ouverture des ventes, part vite",
     "where": "Site du Alishan Forest Railway"
    },
    {
     "id": "hsr2",
     "what": "TGV Chiayi → Tainan (J4) et Tainan → Taipei (J6)",
     "when": "Ouverture ~28 jours avant",
     "where": "thsrc.com.tw / appli T Express"
    },
    {
     "id": "taipei-hotel",
     "what": "Même hôtel à Taipei pour les deux séjours (bagagerie)",
     "when": "Dès les dates fixées",
     "where": "Booking / hôtel"
    }
   ]
  },
  {
   "id": "cn",
   "name": "Chine",
   "flag": "🇨🇳",
   "status": "soon",
   "from": "2027-03-14",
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
