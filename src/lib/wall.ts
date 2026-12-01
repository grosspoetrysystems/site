/** A wall photo: a CC0 or public-domain hedge from Wikimedia Commons, shown as a halftone. */
export interface Picture {
  /** Files in public/wall: <id>.webp and <id>-dots.svg. */
  id: string;
  width: number;
  height: number;
  /** Commons file page: author and licence. */
  source: string;
}

// Projects take pictures in order, so only the first (products + pending) ship in public/wall.
// The rest are kept for new projects; their files are in the hedge-halftones workspace (site-wall/).
export const WALL: readonly Picture[] = [
  {
    id: "945015",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:20180920Spiegelbassin_Schwetzingen12.jpg",
  },
  {
    id: "b9915a",
    width: 1200,
    height: 695,
    source:
      "https://commons.wikimedia.org/wiki/File:Marblehead_Massachusetts_house_with_hedge_doorway_on_peninsula.JPG",
  },
  {
    id: "3b18fa",
    width: 1200,
    height: 1546,
    source:
      "https://commons.wikimedia.org/wiki/File:Schmale_Gasse_im_Wohngebiet.jpg",
  },
  {
    id: "28d090",
    width: 1200,
    height: 796,
    source: "https://commons.wikimedia.org/wiki/File:Topiary_London02.JPG",
  },
  {
    id: "142bf0",
    width: 1200,
    height: 1432,
    source: "https://commons.wikimedia.org/wiki/File:Thuja220118.jpg",
  },
  {
    id: "eed4a0",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Tasmazia_and_Lower_Crackpot.jpg",
  },
  {
    id: "b53241",
    width: 1200,
    height: 720,
    source:
      "https://commons.wikimedia.org/wiki/File:%D9%83%D9%84%D8%A7%D8%A8_%D9%81%D9%8A_%D8%A7%D9%84%D8%AA%D8%AC%D9%85%D8%B9_%D8%A7%D9%84%D8%A3%D9%88%D9%84_22.jpg",
  },
  {
    id: "8dd13b",
    width: 1067,
    height: 800,
    source:
      "https://commons.wikimedia.org/wiki/File:GOCZA%C5%81KOWICE_ZDR%C3%93J,_AB._073.JPG",
  },
  {
    id: "13f9cd",
    width: 1200,
    height: 897,
    source:
      "https://commons.wikimedia.org/wiki/File:A_group_of_topiary_ornamental_greenish_shrub_plants_resembling_water_(or_any_liquid)_poured_downwards_from_a_pot_(or_any_container)_-_in_Kakching_Garden,_Kangleipak_09.jpg",
  },
  {
    id: "4afbbb",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Arbres_nuages_%C3%A0_Vaires-sur-Marne_sous_la_neige.jpg",
  },
  {
    id: "0d4278",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Arbres_nuages_%C3%A0_Vaires-sur-Marne.jpg",
  },
  {
    id: "0dc7f7",
    width: 1200,
    height: 1600,
    source:
      "https://commons.wikimedia.org/wiki/File:Bangkok_city_pillar_-_2017-01-19_-_012.jpg",
  },
  {
    id: "340782",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Bartol_Hall_-_Simmons_College_-_DSC09849.JPG",
  },
  {
    id: "32c14e",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Bouchard_A%C3%AEn%C3%A9_et_Fils_%C3%A0_Beaune_(janvier_2021).jpg",
  },
  {
    id: "765c87",
    width: 1200,
    height: 800,
    source: "https://commons.wikimedia.org/wiki/File:Buxus_09_05_0243.JPG",
  },
  {
    id: "b2e633",
    width: 1200,
    height: 1600,
    source: "https://commons.wikimedia.org/wiki/File:Buxus.jpg",
  },
  {
    id: "853787",
    width: 450,
    height: 300,
    source:
      "https://commons.wikimedia.org/wiki/File:Dise%C3%B1o-jardines-plantas-2-AFin-deMes.jpg",
  },
  {
    id: "744e64",
    width: 1200,
    height: 800,
    source: "https://commons.wikimedia.org/wiki/File:Hedge-891354_1920.jpg",
  },
  {
    id: "120c92",
    width: 1200,
    height: 900,
    source: "https://commons.wikimedia.org/wiki/File:Ivy_hedge.jpg",
  },
  {
    id: "da13ba",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Jaragu%C3%A1_do_Sul_951.JPG",
  },
  {
    id: "38f981",
    width: 1200,
    height: 675,
    source:
      "https://commons.wikimedia.org/wiki/File:Jard%C3%ADn_anexo_Arzobispo_Loayza.jpg",
  },
  {
    id: "4d5c7c",
    width: 1200,
    height: 800,
    source:
      "https://commons.wikimedia.org/wiki/File:Man_going_through_bush_maze_(Unsplash).jpg",
  },
  {
    id: "14ad8d",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Monument_to_Jacinto_Benavente,_Parque_del_Buen_Retiro,_Madrid_-_trees.JPG",
  },
  {
    id: "0bf772",
    width: 1200,
    height: 1600,
    source:
      "https://commons.wikimedia.org/wiki/File:Nature_-_Natura_(14987258796).jpg",
  },
  {
    id: "6d258d",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Nature_-_Natura_(14997797011).jpg",
  },
  {
    id: "3a77cd",
    width: 1200,
    height: 802,
    source:
      "https://commons.wikimedia.org/wiki/File:Parque_del_Retiro_-_Flickr_-_boklm_(1).jpg",
  },
  {
    id: "08d4d6",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Sign-1140900,_Dingle_Peninsula,_Co._Kerry,_Ireland.jpg",
  },
  {
    id: "5d105f",
    width: 1200,
    height: 1600,
    source: "https://commons.wikimedia.org/wiki/File:Spiral_topiary.jpg",
  },
  {
    id: "65c6b7",
    width: 300,
    height: 227,
    source: "https://commons.wikimedia.org/wiki/File:Tejos2.jpg",
  },
  {
    id: "e7843e",
    width: 1200,
    height: 799,
    source:
      "https://commons.wikimedia.org/wiki/File:Topiary_Ch%C3%A2teau_de_Hautefort_10.jpg",
  },
  {
    id: "94537a",
    width: 1200,
    height: 796,
    source: "https://commons.wikimedia.org/wiki/File:Topiary_London.JPG",
  },
  {
    id: "7767a9",
    width: 1200,
    height: 1600,
    source:
      "https://commons.wikimedia.org/wiki/File:Topiary_at_Green_Valley_Park,_Lalpur,_Natore,_Bangladesh_01.jpg",
  },
  {
    id: "b94d52",
    width: 1200,
    height: 900,
    source:
      "https://commons.wikimedia.org/wiki/File:Topiary_at_Green_Valley_Park,_Lalpur,_Natore,_Bangladesh_08.jpg",
  },
];
