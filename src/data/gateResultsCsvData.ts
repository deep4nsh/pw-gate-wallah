export interface CsvRanker {
  id: string;
  name: string;
  rank: number;
  batch: string;
  branch: string;
  photoUrl: string;
}

export interface CelebrationSlide {
  id: string;
  imageUrl: string;
  badge: string;
  title: string;
  subtitle: string;
}

export function extractDriveFileId(url: string): string | null {
  const openMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (openMatch) return openMatch[1];
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  return null;
}

export function getDriveThumbnailUrl(url: string, size = 600): string | null {
  const id = extractDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${size}`;
}

export const PW_CELEBRATION_SLIDES: CelebrationSlide[] = [
  {
    id: 'cel-1',
    imageUrl: '/assets/celeb/DSC00081.jpg',
    badge: 'GATE WALLAH CELEBRATION',
    title: 'Engineers Ka Mahotsav · GATE Result Celebration',
    subtitle: 'Celebrating Physics Wallah & GATE Wallah All India Rankers with faculty and mentors.',
  },
  {
    id: 'cel-2',
    imageUrl: '/assets/celeb/DSC00106.jpg',
    badge: 'RANKERS FELICITATION',
    title: 'Honoring Top AIR Achievers Across All Streams',
    subtitle: 'CS, EC, EE, ME, IN, CE, CH & DA rankers recognized on stage at the PW celebration.',
  },
  {
    id: 'cel-3',
    imageUrl: '/assets/celeb/DSC00147.jpg',
    badge: 'PW GATE FAMILY',
    title: 'Moments of Pride · Mentors & Rankers Together',
    subtitle: 'Turning months of disciplined preparation and PYQ practice into IIT & PSU admits.',
  },
  {
    id: 'cel-4',
    imageUrl: '/assets/celeb/DSC00190.jpg',
    badge: 'TOPPERS STAGE',
    title: 'Live Felicitation & Award Ceremony Highlights',
    subtitle: 'Parakram, Vijay & Shreshth batch rankers celebrated by the GATE Wallah community.',
  },
  {
    id: 'cel-5',
    imageUrl: '/assets/celeb/DSC00386.jpg',
    badge: 'STUDENT APPRECIATION',
    title: 'Unfiltered Joy & Gratitude From GATE Rankers',
    subtitle: 'Real stories of consistency from college students and working professionals.',
  },
  {
    id: 'cel-6',
    imageUrl: '/assets/celeb/DSC00406.jpg',
    badge: 'CAMPUS CELEBRATION',
    title: 'GATE Wallah Sharda University Celebration',
    subtitle: 'Packed auditorium celebrating engineering excellence and top All India Ranks.',
  },
  {
    id: 'cel-7',
    imageUrl: '/assets/celeb/DSC00436.jpg',
    badge: 'HALL OF EXCELLENCE',
    title: 'Three Years of Consistent Top-100 Selections',
    subtitle: 'Proven track record across every core and interdisciplinary GATE branch.',
  },
  {
    id: 'cel-8',
    imageUrl: '/assets/celeb/DSC00576.jpg',
    badge: 'PW MENTORSHIP',
    title: 'Faculty & Students Celebrating Together',
    subtitle: 'Guided by India’s top GATE educators with free and structured learning paths.',
  },
  {
    id: 'cel-9',
    imageUrl: '/assets/celeb/DSC00607.jpg',
    badge: 'ENGINEERS MAHOTSAV',
    title: 'Grand Finale & Rankers Group Showcase',
    subtitle: 'Every ranker’s journey inspiring the next batch of GATE 2027 & 2028 aspirants.',
  },
  {
    id: 'cel-10',
    imageUrl: '/assets/celeb/DSC00651.jpg',
    badge: 'GATE WALLAH · PW',
    title: 'Celebrating India’s Next Generation of Engineers',
    subtitle: 'From free YouTube playlists to top IITs, IISc, and leading PSUs.',
  },
  {
    id: 'cel-11',
    imageUrl: '/assets/celeb/DSC00406-1.jpg',
    badge: 'SHARDA CELEBRATION',
    title: 'GATE Wallah Rankers & Faculty Felicitation',
    subtitle: 'Celebrating perseverance, discipline, and top All India Ranks on stage.',
  },
  {
    id: 'cel-12',
    imageUrl: '/assets/celeb/DSC00491.jpg',
    badge: 'PW COMMUNITY',
    title: 'Standing Ovation for Our GATE Toppers',
    subtitle: 'Every ranker’s journey inspiring thousands of future engineers across India.',
  },
  {
    id: 'cel-13',
    imageUrl: '/assets/celeb/DSC02186.jpg',
    badge: 'TOPPERS MEETUP',
    title: 'Mentors & AIR Holders Sharing the Moment',
    subtitle: 'Candid celebration highlights from the Physics Wallah GATE Wallah event.',
  },
  {
    id: 'cel-14',
    imageUrl: '/assets/celeb/DSC02207.jpg',
    badge: 'AWARD CEREMONY',
    title: 'Honoring Dedication Across Core Engineering Streams',
    subtitle: 'CS, EC, EE, ME, IN, CE, CH & DA achievers celebrated by the PW family.',
  },
  {
    id: 'cel-15',
    imageUrl: '/assets/celeb/DSC04583.jpg',
    badge: 'ENGINEERS MAHOTSAV',
    title: 'Packed House · GATE Result Celebration',
    subtitle: 'Unmatched energy, proud parents, and Physics Wallah mentors together.',
  },
  {
    id: 'cel-16',
    imageUrl: '/assets/celeb/DSC06519.jpg',
    badge: 'PW LEGACY',
    title: 'Turning Ambition Into Top All India Ranks',
    subtitle: 'Three years of proven results powered by structured learning & mentorship.',
  },
];

const RAW_RANKERS: Omit<CsvRanker, 'id'>[] = [
  { name: 'Raja Majhi', rank: 1, batch: 'Parakram & Vijay Batch', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1pzo8PsTuQOt0WLAv4mEZpjBLKpAS4thj' },
  { name: 'Ekta Priyadarshinee', rank: 1, batch: 'Parakram Batch', branch: 'CH', photoUrl: 'https://drive.google.com/file/d/1hKmeja5k0k-bmQeTNivJzlOZ7fWXsmW1/view?usp=sharing' },
  { name: 'SH GOWTHAM GUDIMELLA', rank: 1, batch: 'Test Series', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1GrIrtfkuxO6Q6yg8KxDmLgTMnEEAeMXe' },
  { name: 'Kushagra Mishra', rank: 1, batch: 'Vijay Batch', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1S9JEisUEt-S0fwgCjqksJKOOzn-yjzNx' },
  { name: 'Prabal Srivastava', rank: 2, batch: 'Parakram Batch', branch: 'ES', photoUrl: 'https://drive.google.com/file/d/1z1H4yX5pyiBsC-wgM4AHg5C2YpH2hPLk/view?usp=sharing' },
  { name: 'Prasad Naik', rank: 2, batch: 'Parakram Batch', branch: 'PI', photoUrl: 'https://drive.google.com/open?id=1u2ScDKjGOTtNKPPvzgLpIW_XMTu2N8Bl' },
  { name: 'Raja Majhi', rank: 4, batch: 'Parakram & Vijay Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1pzo8PsTuQOt0WLAv4mEZpjBLKpAS4thj' },
  { name: 'Rajat Pareek', rank: 4, batch: 'SUPER 1500 Batch & Test Series', branch: 'XE', photoUrl: 'https://drive.google.com/file/d/1Os-zxQSdpuiHfDCcMRNQAuyn2SAMoh9w/view?usp=sharing' },
  { name: 'SH GOWTHAM GUDIMELLA', rank: 4, batch: 'Test Series', branch: 'PI', photoUrl: 'https://drive.google.com/open?id=1GrIrtfkuxO6Q6yg8KxDmLgTMnEEAeMXe' },
  { name: 'Bonam Madhava', rank: 5, batch: 'Parakram Batch', branch: 'PI', photoUrl: 'https://drive.google.com/file/d/1XXVFhH8JHzXl9vEGJPxXoimVtjM4iOUr/view?usp=sharing' },
  { name: 'Akhil Deep', rank: 5, batch: 'Parakram Batch', branch: 'CH', photoUrl: 'https://drive.google.com/file/d/10c-ECe5-MYihnMqzu5zjIAEF2sCqrPQC/view' },
  { name: 'Amit Kumar', rank: 5, batch: 'Parakram Batch', branch: 'XE', photoUrl: 'https://drive.google.com/file/d/1mFk9S6VtClVLbjz3KSXU0T9zwjQjKG8d/view?usp=sharing' },
  { name: 'Piyush Mohanty', rank: 6, batch: 'Test Series', branch: 'CH', photoUrl: 'https://drive.google.com/open?id=1ZL5pvTHnd5J8f0A4l9REfjAXrjPPKT2W' },
  { name: 'Shreyansh Singh', rank: 6, batch: 'Parakram Batch', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1gE7SAoYZepeskgf9LSqqINxEkFGI5YyQ' },
  { name: 'Pothuri Raju', rank: 7, batch: 'Test Series', branch: 'ECE', photoUrl: 'https://drive.google.com/file/d/1G_pcFzLrKMM4K2SW2BW1hD6wnr4I1WTX/view?usp=sharing' },
  { name: 'Rahul Sharma', rank: 7, batch: 'Vijay Batch', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1_efFNW3vtcXxcw6iQSBkraF2j2qVSOD8' },
  { name: 'Om Ramesh Auti', rank: 7, batch: 'Vijay Batch', branch: 'CH', photoUrl: 'https://drive.google.com/open?id=1N8Z6fNCqcXvY9mJKhB4vQMlvVcAwCExD' },
  { name: 'Rishikesh Sahi', rank: 9, batch: 'Parakram Batch', branch: 'CE', photoUrl: 'https://drive.google.com/file/d/1CwUqyU_9TKK4WYPPXOK5Gw1a9MXN9e3h/view?usp=sharing' },
  { name: 'Mohok Bhaduri', rank: 9, batch: 'Parakram Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1mMe2FO1mYB8Jk-dpmFRnm3Eg7Lte3lKK' },
  { name: 'Amjad Khan', rank: 11, batch: 'Shreshth Batch & Test Series', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1U_-tlAUE7uA_qCpqPdatX00f3TUfemvq' },
  { name: 'D VENKATA SAI LOKESH REDDY', rank: 13, batch: 'Parakram Batch & Test Series', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=12-Af6vVYMVSw68kujw1_fRwlRoFI5MQ6' },
  { name: 'Akhilesh Sangrai', rank: 15, batch: 'Shreshth & SUPER 1500 Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1Y2Zf1X9vqtWbGKodaz4tspBDkzpZXlli' },
  { name: 'Aayush Narway', rank: 16, batch: 'Parakram Batch', branch: 'ME', photoUrl: 'https://drive.google.com/file/d/1VwVyQiKFRRkvYJlkOuvN3cA3KaSmr3WJ/view?usp=sharing' },
  { name: 'Sauhardya Dutta', rank: 16, batch: 'ESE Batch', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=1bP2d2xF-pwlKYNCxK662wm5-UN_ULkqC' },
  { name: 'Aayush Narway', rank: 17, batch: 'Parakram Batch', branch: 'XE', photoUrl: 'https://drive.google.com/file/d/1VwVyQiKFRRkvYJlkOuvN3cA3KaSmr3WJ/view?usp=sharing' },
  { name: 'Sameer Kulkarni', rank: 17, batch: 'Test Series', branch: 'CH', photoUrl: 'https://drive.google.com/open?id=1idFbKVwaRDshUftjhjNH38mR9lYMHiVL' },
  { name: 'SACHIN CHAUDHARY', rank: 18, batch: 'Shreshth Batch', branch: 'CSE', photoUrl: 'https://drive.google.com/open?id=13aWeCn2TEtbuIr4NbAQCZSWtQb8erx_U' },
  { name: 'ADITYA KUMAR PRASAD', rank: 20, batch: 'Test Series', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1Vx3Nh-OPBbabXUz32XSN3xhUtrumrO4L' },
  { name: 'Aditya Raj', rank: 23, batch: 'Parakram Batch', branch: 'DA', photoUrl: 'https://drive.google.com/open?id=1KtxeF9EZn8dYfieURL4Hqmk1k-Mm6yz2' },
  { name: 'Harsh Prashant Shelke', rank: 25, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1xKZtcdofP0E6mV-9VZGiuf5nlswwvMpA' },
  { name: 'ANANT NARAYAN UPADHYAY', rank: 26, batch: 'Shreshth Batch', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=1pnXbtcbQ-PQz5vxrE8fiwFsARqXkE7SY' },
  { name: 'Dhruv Gupta', rank: 26, batch: 'Parakram Batch', branch: 'DA', photoUrl: 'https://drive.google.com/open?id=1AVYBxUj5GAbgdTJhzkJh5cSfxbDY1yAw' },
  { name: 'Palendra Singh', rank: 26, batch: 'ESE Mains', branch: 'ME', photoUrl: 'https://drive.google.com/file/d/1NCOPVDO4PfbsONSx0bdghv0Hw8MiC4HH/view?usp=sharing' },
  { name: 'Harsh Prashant Shelke', rank: 28, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1xKZtcdofP0E6mV-9VZGiuf5nlswwvMpA' },
  { name: 'SUMANT KUMAR PRIYAVART', rank: 29, batch: 'Vijay Batch', branch: 'CH', photoUrl: 'https://drive.google.com/open?id=1mexb6XVh6Il-61zDARcdHHjlqs9Xli3O' },
  { name: 'Rahul sharma', rank: 36, batch: 'Vijay Batch', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1_efFNW3vtcXxcw6iQSBkraF2j2qVSOD8' },
  { name: 'Shreyas Devesh', rank: 38, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1uDMEQ9IiSfNlVNPLDrQBliM5bK3JC_W7' },
  { name: 'Kamaldeep', rank: 39, batch: 'Parakram & Vijay Batch', branch: 'CE', photoUrl: 'https://drive.google.com/open?id=1gcSY26tA02Dh780DcVRlGJJG36-A4pCT' },
  { name: 'MUSANALLI BUGUDE MANOJ KUMAR', rank: 43, batch: 'Shreshth Batch', branch: 'CS', photoUrl: 'https://drive.google.com/open?id=1oVmcT4zH9IPRVksP-yeuhGHxnnU904YL' },
  { name: 'Rishab jha', rank: 43, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1sVQthI28sEAor5xof6jvgm9zDudOlyLF' },
  { name: 'Kripa Shankar Ojha', rank: 44, batch: 'ESE Batch & Test Series', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=10UYFedkg9zVmfo4bH7qqPMg_sz4tN9jP' },
  { name: 'Anand Jain', rank: 44, batch: 'Test Series', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1oLcJYKNKzkCGV3r7_MXxKLmFPs6HOu10' },
  { name: 'Hardik', rank: 46, batch: 'Parakram Batch', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1nK-Dcf8FdxURi5KOX7m2PCT_G3n5lE_-' },
  { name: 'Dipro Sen', rank: 46, batch: 'Parakram Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1ldPyw3dNDC3YFWbuDp5bb0fNFyjEv3tf' },
  { name: 'Saleem Shahid', rank: 47, batch: 'Parakram Batch', branch: 'CE', photoUrl: 'https://drive.google.com/open?id=1m1BgZDbqsDnXD84q1vDMsc-6GdlaiAzw' },
  { name: 'Uday Kumar Mahto', rank: 48, batch: 'Parakram Batch', branch: 'CH', photoUrl: 'https://drive.google.com/open?id=1H-HgdxwJYQJdKcRNsm0ee65-HyUSOVa6' },
  { name: 'Vaibhav Mandhyan', rank: 49, batch: 'Shreshth Batch', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=1WBakxElfAaeB693UCfjHiczsNoHAefLi' },
  { name: 'Dasvind Verma', rank: 49, batch: 'Test Series', branch: 'CE', photoUrl: 'https://drive.google.com/open?id=1ypeOQ3RepYPXgempuNxUWa2oAUir7ySM' },
  { name: 'RAVINDRA SINGH', rank: 51, batch: 'Vijay & SUPER 1500 Batch', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1eQtgN7FFaO8vpY5xtQd4W9VLoOmj5jA9' },
  { name: 'Akaasapu Tilak Devi Prasanth', rank: 54, batch: 'Shreshth Batch', branch: 'CS', photoUrl: 'https://drive.google.com/file/d/1-__5aT5cLhAGlVh0FcyQoeAdpch5vmuE/view?usp=sharing' },
  { name: 'Avani Paresh Gajallewar', rank: 56, batch: 'Parakram Batch & Test Series', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1g7JlI0wVGHPqo8D7oA0L41waJCCaIVoA' },
  { name: 'Shudhanshu', rank: 57, batch: 'Parakram Batch', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1Dk2UC_oVCKiPn5zfRDtzkwqHUbS6P9IE' },
  { name: 'Koteeshwar', rank: 58, batch: 'SUPER 1500 Batch & Test Series', branch: 'CS', photoUrl: 'https://drive.google.com/open?id=1ludxTikBG5jiXjDxPtT7VjmaONJni52p' },
  { name: 'SATYAM SANTRA', rank: 61, batch: 'Vijay & SUPER 1500 Batch', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1CgOqpMK1Ex65MmefkuNRrPz_EsjBJ31Y' },
  { name: 'Mahendra Singh Shekhawat', rank: 63, batch: 'Shreshth, SUPER 1500 Batch & Test Series', branch: 'DA', photoUrl: 'https://drive.google.com/open?id=1sc0GjZK1vMbJH8Rxj-emGvvfxiRwyBNm' },
  { name: 'Soumojit Basu', rank: 65, batch: 'Vijay, Parakram, SUPER 1500 Batch & Test Series', branch: 'PI', photoUrl: 'https://drive.google.com/open?id=1U4X2XRr3Mol7H9owE57O6jxM2rn2m5ZY' },
  { name: 'Rishabh Kumar', rank: 66, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1tCY3e8lu__cfbfW97XTuOVxfwRtOCEZi' },
  { name: 'Ashutosh Kumar Singh', rank: 67, batch: 'Shreshth Batch & Test Series', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1g-4Ec96yko8knXJtaZlbJH7x7vm8O5pu' },
  { name: 'Madaka Ajay Kumar', rank: 69, batch: 'Parakram Batch', branch: 'CS', photoUrl: 'https://drive.google.com/open?id=1mG2I1X02s35B0DrHAWs2c8BijafNwokJ' },
  { name: 'Nikhil Chhillar', rank: 70, batch: 'Shreshth Batch', branch: 'CSE', photoUrl: 'https://drive.google.com/open?id=1LLxliB-Nf-EHCobOXaYLcrMYsoPWVbst' },
  { name: 'Prasad Naik', rank: 73, batch: 'Parakram Batch', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1u2ScDKjGOTtNKPPvzgLpIW_XMTu2N8Bl' },
  { name: 'SAJAL KUMAR SINGH', rank: 75, batch: 'ESE Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1_17Fd_0uXv0ZuBuDz-ExfuTidpF_odJd' },
  { name: 'Gagan Eswar', rank: 75, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'DA', photoUrl: 'https://drive.google.com/open?id=119ml6ntGY8ttGbPgHVtsUIQqilTVnuFX' },
  { name: 'Shantanu', rank: 76, batch: 'Parakram, SUPER 1500 Batch & Test Series', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=1YxipkaQbT2uVDaN22T6En_zKA7MiQCO3' },
  { name: 'Shivansh Kumar', rank: 82, batch: 'Parakram & Shreshth Batch', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1nPlBovYBCMEuGt4DCy4qQe43qxN2-N-J' },
  { name: 'Kartike Garg', rank: 84, batch: 'Parakram Batch', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1r0Yy_q6u06WxUr2ByRipwl-73MtCJtlv' },
  { name: 'Shudhanshu', rank: 88, batch: 'Parakram Batch', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1Dk2UC_oVCKiPn5zfRDtzkwqHUbS6P9IE' },
  { name: 'Shreerang Rajesh Deshpande', rank: 88, batch: 'Parakram Batch', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=135HqMHctaXDc4dJXm1GiUo7iIOCYKbVh' },
  { name: 'Manish Sharma', rank: 92, batch: 'ISRO Batch & Test Series', branch: 'XE', photoUrl: 'https://drive.google.com/open?id=1M0hS4NQzilv8cmZ3nf_aSkijbeQDnaI_' },
  { name: 'MD ZAHID HUSSAIN', rank: 92, batch: 'Vijay Batch', branch: 'CS', photoUrl: 'https://drive.google.com/open?id=1VS3nMxzncfHUh8A4zNCvnwjPlhDsgBM1' },
  { name: 'Saptarshi Bandyopadhyay', rank: 93, batch: 'Parakram & SUPER 1500 Batch', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1UsBFAfNsAhnLB1E0LGPDS6h7LhYkNsQj' },
  { name: 'Suryansh Tiwari', rank: 94, batch: 'Shreshth Batch', branch: 'CE', photoUrl: 'https://drive.google.com/open?id=1sMTHcbpCTFZMHG9V01PXgB-MdDRMEkO-' },
  { name: 'Sk Iftikar uddin', rank: 96, batch: 'Vijay, SUPER 1500 Batch & Test Series', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1eEBpCk3qCOrpq_-Wa_wMAppboyp_oo2D' },
  { name: 'Sourabh Dodiya', rank: 97, batch: 'ESE Batch', branch: 'CE', photoUrl: 'https://drive.google.com/open?id=1BC6PXoRaZoczisoitj4YkQM6cBBuFfZk' },
  { name: 'Srijit Samaddar', rank: 99, batch: 'Parakram Batch', branch: 'EE', photoUrl: 'https://drive.google.com/open?id=18yCYmR2E7KHDH-7mp_ceWtJ9Z55XPxx3' },
  { name: 'Abhik Shil', rank: 99, batch: 'SUPER 1500 Batch & Test Series', branch: 'CS', photoUrl: 'https://drive.google.com/open?id=1B35ef98d2gg3U6PsWv9M91mRDnv4wnAu' },
  { name: 'Rajat Pareek', rank: 107, batch: 'SUPER 1500 Batch & Test Series', branch: 'ME', photoUrl: 'https://drive.google.com/file/d/1Os-zxQSdpuiHfDCcMRNQAuyn2SAMoh9w/view?usp=sharing' },
  { name: 'Vaibhav Mandhyan', rank: 115, batch: 'Shreshth Batch', branch: 'IN', photoUrl: 'https://drive.google.com/open?id=1WBakxElfAaeB693UCfjHiczsNoHAefLi' },
  { name: 'Hardik', rank: 116, batch: 'Parakram Batch', branch: 'ME', photoUrl: 'https://drive.google.com/open?id=1nK-Dcf8FdxURi5KOX7m2PCT_G3n5lE_-' },
  { name: 'Sauhardya Dutta', rank: 355, batch: 'ESE Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1bP2d2xF-pwlKYNCxK662wm5-UN_ULkqC' },
  { name: 'Shivansh Kumar', rank: 622, batch: 'Parakram & Shreshth Batch', branch: 'ECE', photoUrl: 'https://drive.google.com/open?id=1nPlBovYBCMEuGt4DCy4qQe43qxN2-N-J' },
];

export const CSV_RANKERS_SORTED: CsvRanker[] = [...RAW_RANKERS]
  .sort((a, b) => a.rank - b.rank)
  .map((item, idx) => ({
    ...item,
    id: `csv-ranker-${idx + 1}`,
  }));
