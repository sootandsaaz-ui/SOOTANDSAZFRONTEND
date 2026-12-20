/**
 * Sources for the stock photos in public/images (all from Wikimedia Commons).
 * CC BY / CC BY-SA images must stay credited while they are on the site.
 * Remove an entry when you replace its files with your own photos.
 */
export interface Credit {
  subject: string;
  files: string[];
  author: string;
  license: string;
  source: string;
}

const C = "https://commons.wikimedia.org/wiki/File:";

export const PHOTO_CREDITS: Credit[] = [
  { subject: "Banarasi sari pallu", files: ["hero.jpg"], author: "ashish4", license: "Public domain", source: `${C}Banarasi_sari_pallu_by_ashish4.JPG` },
  { subject: "Silk saree", files: [], author: "Unknown", license: "CC0", source: `${C}Saree29.jpg` },
  { subject: "Banarasi bandhani saree", files: ["cat-sarees.jpg"], author: "Kutch.artesania", license: "CC BY-SA 4.0", source: `${C}Crape_silk_fabric_Banarasi_work_bandhani_saree.jpg` },
  { subject: "Embroidered kurta", files: ["cat-kurtas.jpg"], author: "The Metropolitan Museum of Art", license: "CC0", source: `${C}Kurta_MET_CI43.90.44_F.jpg` },
  { subject: "Embroidered kurta (green)", files: [], author: "The Metropolitan Museum of Art", license: "CC0", source: `${C}Kurta_MET_CI50.16.6_F.jpg` },
  { subject: "Phulkari embroidery", files: ["cat-dupattas.jpg"], author: "Sheebamadanloewinger", license: "CC BY-SA 4.0", source: `${C}Contemporary_Phulkari_design.jpg` },
  { subject: "Chikan embroidery on a saree pallu", files: ["cat-fabrics.jpg"], author: "आशीष भटनागर", license: "Public domain", source: `${C}Chikan_embroidery_on_a_saree_pallu.jpg` },
  { subject: "Chikan embroidery, Lucknow", files: [], author: "Joey Berzowska", license: "CC BY 2.0", source: `${C}Chikan_embroidery,_Lucknow.jpg` },
  { subject: "Jhumkas", files: ["cat-earrings.jpg"], author: "Pragyajain98", license: "CC BY-SA 4.0", source: `${C}Jhumkas.jpg` },
  { subject: "Cuttack tarkasi (silver filigree) pendant & earrings", files: ["cat-necklaces.jpg"], author: "ଆଶୁତୋଷ କର", license: "CC BY-SA 3.0", source: `${C}Cuttack_Tarkasi_(silver_filigree)_pendant_%26_ear_rings.jpg` },
  { subject: "Bangles in Jodhpur", files: [], author: "Pradeep717", license: "CC BY-SA 4.0", source: `${C}Bangles_in_Jodhpur.jpg` },
  { subject: "Ring, India, 19th century", files: [], author: "Cooper Hewitt, Smithsonian Design Museum", license: "Public domain", source: `${C}Ring_(India),_19th_century_(CH_18333135).jpg` },
];
