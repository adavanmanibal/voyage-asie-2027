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
          "summary": "Grosse valise laissée à l'hôtel de Taipei, TGV vers 12h30, Tainan à 15h. Hayashi et temple de Confucius, marché de nuit de Dadong (ouvert le mardi), Shennong Street aux lanternes.",
          "sleep": "Tainan",
          "color": "#b91c1c",
          "stops": [
            {
              "order": 1,
              "name": "Matinée libre à Taipei",
              "time": "Matin",
              "info": "Check-out en gardant la chambre pour le 12 : on laisse les grandes valises à l'hôtel (même hôtel pour les nuits du 7-8 et du 12-14) et on part avec un sac pour 3 nuits. Le petit train forestier accepte les bagages, mais la place est limitée.",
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
              "name": "Hayashi Department Store",
              "time": "Après-midi",
              "info": "Grand magasin de 1932 restauré, design taïwanais et terrasse sur le toit, à 2 min du musée.",
              "address": "林百貨, 台南市中西區",
              "lat": 22.99179,
              "lng": 120.20252
            },
            {
              "order": 5,
              "name": "Temple de Confucius",
              "time": "Fin d'après-midi",
              "info": "Construit en 1666, le plus ancien de Taïwan. Complexe rouge compact, entrée du site principal gratuite. La rue Fuzhong juste en face pour un premier snack.",
              "address": "臺南孔子廟, 台南市中西區",
              "lat": 22.99053,
              "lng": 120.20404
            },
            {
              "order": 6,
              "name": "Marché de nuit de Dadong",
              "time": "Dîner",
              "info": "Ouvert lundi, mardi et vendredi seulement, donc c'est ce soir. À l'est du centre (taxi/Uber ~10 min). Okonomiyaki, poulet frit taïwanais, boules de patate douce frites.",
              "address": "大東夜市, 台南市東區林森路一段",
              "lat": 22.9825,
              "lng": 120.2265
            },
            {
              "order": 7,
              "name": "Shennong Street & Den of Thieves",
              "time": "Soirée",
              "info": "Rue de l'époque Qing où accostaient les marchands, plus belle la nuit avec les lanternes allumées. Juste à côté, Den of Thieves : bar minuscule caché à l'étage du marché Shuixian. Menu en mandarin, minimum NT$400/pers., cocktail ~NT$380 (essayer gin-pistache).",
              "address": "神農街, 台南市中西區",
              "lat": 22.99757,
              "lng": 120.19655
            }
          ],
          "options": [
            {
              "order": 2,
              "name": "Anping Tree House",
              "time": "Option fin d'après-midi",
              "info": "Si on arrive tôt : l'entrepôt envahi par les banyans (ouvert jusqu'à 17h, NT$70) puis le fort d'Anping. Uber ~20 min depuis le centre.",
              "address": "安平樹屋, 台南市安平區",
              "lat": 23.00385,
              "lng": 120.1598
            }
          ]
        },
        {
          "key": "J4",
          "date": "2027-03-10",
          "title": "Journée à Kaohsiung",
          "sleep": "Tainan",
          "color": "#0369a1",
          "summary": "Train pour Kaohsiung (~40 min) : pagodes du Dragon et du Tigre, street art de Pier-2, ferry pour Cijin et coucher de soleil sur la mer, dîner au port, retour à Tainan le soir.",
          "stops": [
            {
              "order": 1,
              "name": "Petit-déj à Tainan + train",
              "time": "~8h30",
              "info": "Soupe de bœuf (ou Peko Peko) puis train TRA de la gare de Tainan. Descendre à Xinzuoying (~40 min) pour le Lotus Pond. Pas de réservation nécessaire, carte EasyCard acceptée.",
              "address": "台南車站, 台南市東區",
              "lat": 22.9971,
              "lng": 120.2127
            },
            {
              "order": 2,
              "name": "Lotus Pond, pagodes du Dragon et du Tigre",
              "time": "Matin",
              "info": "On entre par la gueule du dragon et on ressort par celle du tigre. Temples tout autour du lac. À ~15 min à pied ou en taxi de la gare de Xinzuoying.",
              "address": "蓮池潭龍虎塔, 高雄市左營區",
              "lat": 22.6812,
              "lng": 120.2948
            },
            {
              "order": 3,
              "name": "Pier-2 Art Center",
              "time": "Midi",
              "info": "Anciens entrepôts portuaires : street art, expos, boutiques de créateurs, déjeuner dans le coin. MRT jusqu'à Yanchengpu. Location de vélos le long des quais.",
              "address": "駁二藝術特區, 高雄市鹽埕區",
              "lat": 22.62,
              "lng": 120.2815
            },
            {
              "order": 4,
              "name": "Ferry pour Cijin",
              "time": "Après-midi",
              "info": "Ferry depuis l'embarcadère de Gushan (~5-10 min, carte EasyCard). Sur l'île : rue des fruits de mer, phare, fort et plage de sable noir.",
              "address": "旗津渡輪站, 高雄市旗津區",
              "lat": 22.61407,
              "lng": 120.26967
            },
            {
              "order": 5,
              "name": "Coucher de soleil à Cijin",
              "time": "Coucher de soleil",
              "info": "Vue sur le port et la skyline depuis la plage ou le phare. Le meilleur moment de Kaohsiung.",
              "address": "旗津海水浴場, 高雄市旗津區",
              "lat": 22.6105,
              "lng": 120.2668
            },
            {
              "order": 6,
              "name": "Dîner : port ou marché de nuit de Liuhe",
              "time": "Soir",
              "info": "Retour en ferry, bars et restos le long du port et de la Love River, ou marché de nuit de Liuhe (MRT Formosa Boulevard). Train de retour vers Tainan depuis la gare de Kaohsiung (~40 min-1h), il y en a jusque tard.",
              "address": "六合夜市, 高雄市新興區",
              "lat": 22.6326,
              "lng": 120.2995
            }
          ],
          "options": [
            {
              "order": 0,
              "name": "Fo Guang Shan (monastère)",
              "time": "Option à la place de Lotus Pond",
              "info": "Immense monastère bouddhiste et Bouddha géant, à ~40 min de bus de la gare HSR de Zuoying. Ça prend une demi-journée : à faire seulement si on préfère ça au Lotus Pond et à Pier-2.",
              "address": "佛光山, 高雄市大樹區",
              "lat": 22.7559,
              "lng": 120.4427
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
              "info": "Soupe de bœuf à 7h pour finir Tainan, puis train classique TRA depuis la gare de Tainan (Tze-Chiang ~1h, réservable sur l'appli Taiwan Railway). Il arrive directement à la gare de Chiayi d'où part le petit train forestier : pas besoin du TGV. Viser 9h à Chiayi.",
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
              "name": "Étangs des Sœurs, cerisiers & coucher de soleil",
              "time": "Fin de journée",
              "info": "Une seule nuit, donc on enchaîne : balade jusqu'aux étangs des Sœurs à pied depuis la gare (dernier petit train pour Zhaoping vers 15h30), cerisiers autour de la gare (début de saison mi-mars), coucher de soleil à Ogasawara. Froid le soir (proche de 0 °C), souvent du brouillard : doudoune.",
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
          "title": "Lever de soleil, arbres géants, retour à Taipei",
          "sleep": "Taipei",
          "color": "#0f766e",
          "summary": "Mer de nuages au lever du soleil à Zhushan, sentier des arbres géants jusqu'à Shenmu, puis bus pour Chiayi, riz à la dinde et TGV. Taipei le soir.",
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
              "name": "Sentier des arbres géants",
              "time": "Matin",
              "info": "Petite ligne Alishan → Zhaoping (6 min, NT$100), puis la boucle à pied jusqu'à Shenmu (50 min annoncées, compter le double) : Trois Frères, Quatre Sœurs, cyprès rouges millénaires, temple Shouzhen. Retour en petit train depuis Shenmu (7 min, NT$100).",
              "address": "阿里山巨木群棧道, 嘉義縣阿里山鄉",
              "lat": 23.51674,
              "lng": 120.80961
            },
            {
              "order": 3,
              "name": "Bus Alishan → Chiayi",
              "time": "Début d'après-midi",
              "info": "Bus 7322 vers la gare de Chiayi (départ observé vers 14h58, aussi 9h00/9h58 le matin) ou bus 7329 direct jusqu'à la gare TGV de Chiayi. ~2h30. Horaires à revérifier sur place à l'arrivée. Les groupes montent en premier : arriver tôt. Alternative plus jolie : petit train n°8 Alishan 11h50 → Chiayi 15h45 (à réserver).",
              "address": "阿里山轉運站, 嘉義縣阿里山鄉",
              "lat": 23.51007,
              "lng": 120.80426
            },
            {
              "order": 4,
              "name": "Riz à la dinde (火雞肉飯)",
              "time": "Fin d'après-midi",
              "info": "La spécialité de Chiayi, ~NT$30 le bol. Deux adresses face à face : A-Lou Shi (阿樓師, version traditionnelle) et A-Hong Shi (阿宏師, plus moderne). Le marché de nuit de la rue Wenhua est juste à côté. Consignes à bagages à la gare de Chiayi si besoin.",
              "address": "文化路夜市, 嘉義市東區",
              "lat": 23.4802,
              "lng": 120.4501
            },
            {
              "order": 5,
              "name": "Navette 7211 → gare TGV de Chiayi",
              "time": "Début d'après-midi",
              "info": "Navette gratuite sur présentation du billet TGV, toutes les 20-30 min, ~20 min. Elle part de l'arrière de la gare de Chiayi. Demander au chauffeur pour confirmer.",
              "address": "高鐵嘉義站, 嘉義縣太保市",
              "lat": 23.45925,
              "lng": 120.32282
            },
            {
              "order": 6,
              "name": "TGV Chiayi → Taipei",
              "time": "Soir",
              "info": "Environ 1h20-1h30. Retour au même hôtel, on récupère les valises. Dîner simple près de l'hôtel.",
              "address": "台北車站, 台北市中正區",
              "lat": 25.0478,
              "lng": 121.517
            }
          ],
          "options": []
        },
        {
          "key": "J7",
          "date": "2027-03-13",
          "title": "Taipei : sources chaudes et thé",
          "sleep": "Taipei",
          "color": "#7c3aed",
          "summary": "Journée à Taipei : bains de Beitou le matin, téléphérique de Maokong et maisons de thé au coucher du soleil, marché de nuit de Ningxia.",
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
              "name": "Maokong (téléphérique & thé)",
              "time": "Fin d'après-midi",
              "info": "Téléphérique depuis le zoo de Taipei au-dessus des collines, maisons de thé avec vue sur la ville au coucher du soleil. Fermé certains lundis pour maintenance, vérifier.",
              "address": "貓空纜車貓空站, 台北市文山區",
              "lat": 24.99595,
              "lng": 121.57633
            },
            {
              "order": 4,
              "name": "Marché de nuit de Ningxia",
              "time": "Soir",
              "info": "Petit marché très orienté nourriture, plus local que Shilin. Omelette aux huîtres, boules de taro. Soirée tranquille après une longue journée.",
              "address": "寧夏夜市, 台北市大同區",
              "lat": 25.05668,
              "lng": 121.51536
            }
          ],
          "options": [
            {
              "order": 4,
              "name": "Musée national du Palais",
              "time": "Option pluie",
              "info": "Une des plus grandes collections d'art chinois au monde. Bonne option s'il pleut.",
              "address": "國立故宮博物院, 台北市士林區",
              "lat": 25.1024,
              "lng": 121.5485
            }
          ]
        },
        {
          "key": "J8",
          "date": "2027-03-14",
          "title": "Excursion depuis Taipei : Keelung & côte nord",
          "sleep": "Taipei",
          "color": "#0891b2",
          "summary": "Côte nord-est : falaises et rochers sculptés de l'île Heping à Keelung, marché de nuit de Miaokou. Alternatives : Yangmingshan ou Wulai.",
          "stops": [
            {
              "order": 1,
              "name": "Bus/train Taipei → Keelung",
              "time": "Matin",
              "info": "Bus depuis la gare de bus de Taipei ou train TRA (~45 min-1h). Puis bus ou taxi jusqu'à l'île Heping.",
              "address": "基隆車站, 基隆市仁愛區",
              "lat": 25.1318,
              "lng": 121.7397
            },
            {
              "order": 2,
              "name": "Heping Island Park",
              "time": "Matin-midi",
              "info": "Parc géologique au bord de l'océan : rochers érodés, piscine d'eau de mer, sentiers sur les falaises. Entrée payante.",
              "address": "和平島公園, 基隆市中正區",
              "lat": 25.1609,
              "lng": 121.7633
            },
            {
              "order": 3,
              "name": "Port de Keelung & Zhengbin",
              "time": "Après-midi",
              "info": "Maisons colorées du port de Zhengbin, balade sur le front de mer.",
              "address": "正濱漁港, 基隆市中正區",
              "lat": 25.1515,
              "lng": 121.7718
            },
            {
              "order": 4,
              "name": "Marché de nuit de Miaokou",
              "time": "Soir",
              "info": "L'un des meilleurs marchés de nuit de Taïwan, surtout pour les fruits de mer, autour d'un temple. Puis retour à Taipei (~1h).",
              "address": "基隆廟口夜市, 基隆市仁愛區",
              "lat": 25.1283,
              "lng": 121.7434
            }
          ],
          "options": [
            {
              "order": 0,
              "name": "Yangmingshan (alternative)",
              "time": "Option journée",
              "info": "Parc national volcanique au nord de Taipei : fumerolles de Xiaoyoukeng, randonnée du Qixingshan, prairies de Qingtiangang. Bus depuis le MRT Jiantan.",
              "address": "小油坑, 台北市北投區",
              "lat": 25.1755,
              "lng": 121.5466
            },
            {
              "order": 0,
              "name": "Wulai (alternative)",
              "time": "Option journée",
              "info": "Village aborigène atayal dans les montagnes au sud de Taipei : vieille rue, cascade, petit train et sources chaudes. Bus 849 depuis le MRT Xindian (~40 min).",
              "address": "烏來老街, 新北市烏來區",
              "lat": 24.8656,
              "lng": 121.5509
            }
          ]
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
          "day": "J4",
          "optional": false,
          "label": "Train TRA Tainan ↔ Kaohsiung (aller-retour)",
          "mode": "train",
          "info": "~40 min, trains fréquents, sans réservation.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8D%97%E8%BB%8A%E7%AB%99&destination=%E9%AB%98%E9%9B%84%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              22.9971,
              120.2127
            ],
            [
              22.9,
              120.24
            ],
            [
              22.8,
              120.27
            ],
            [
              22.6871,
              120.3076
            ],
            [
              22.6394,
              120.3025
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
          "day": "J6",
          "optional": false,
          "label": "Bus Alishan → Chiayi",
          "mode": "bus",
          "info": "7322 vers la gare de Chiayi ou 7329 vers la gare TGV, ~2h30. Tracé indicatif.",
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
          "day": "J6",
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
        },
        {
          "day": "J8",
          "optional": false,
          "label": "Taipei ↔ Keelung",
          "mode": "train",
          "info": "Train TRA ou bus, ~45 min-1h.",
          "gmaps": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B0%E5%8C%97%E8%BB%8A%E7%AB%99&destination=%E5%9F%BA%E9%9A%86%E8%BB%8A%E7%AB%99&travelmode=transit",
          "path": [
            [
              25.0478,
              121.517
            ],
            [
              25.06,
              121.6
            ],
            [
              25.08,
              121.68
            ],
            [
              25.1318,
              121.7397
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
          1
        ],
        [
          "Taipei",
          3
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
          "when": "À décider",
          "where": "EVA Air"
        },
        {
          "id": "alishan-hotel",
          "what": "Hôtel dans le parc d'Alishan, nuit du jeu. 11",
          "when": "Maintenant (saison des cerisiers), avec annulation gratuite si possible",
          "where": "Booking / sites des hôtels"
        },
        {
          "id": "taipei-hotel",
          "what": "Hôtel Taipei, nuits du 7, 8, 12, 13 et 14 (même hôtel, valises gardées du 9 au 12, check-in tôt le 7)",
          "when": "Dès que possible",
          "where": "Booking / hôtel"
        },
        {
          "id": "tainan-hotel",
          "what": "Hôtel à Tainan (West Central District), nuits du 9 et 10",
          "when": "Tôt, peu de choix",
          "where": "Booking"
        },
        {
          "id": "forest",
          "what": "Train forestier n°5 Chiayi 10h00 → Alishan (jeu. 11 mars)",
          "when": "Klook / Trip.com / EasyGo : ventes ~60 j avant (vers le 10 janv.). Site officiel : 14 j avant à 6h heure de Taïwan (24 févr. 23h, heure de Paris), part en quelques secondes",
          "where": "Klook, Trip.com, Alishan EasyGo ou afrts.forest.gov.tw"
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
          "what": "TGV Chiayi → Taipei (ven. 12, fin d'après-midi)",
          "when": "Ouverture ~28 jours avant",
          "where": "thsrc.com.tw / appli T Express"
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
