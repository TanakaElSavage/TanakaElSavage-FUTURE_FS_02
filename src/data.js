export const folderStructure = {
  sidebar: [
    { name: "Desktop", type: "folder", icon: "desktop" },
    { name: "Documents", type: "folder", icon: "folder" },
    { name: "Pictures", type: "folder", icon: "image" },
    { name: "EA SPORTS FC 24", type: "folder", icon: "game" },
    { name: "Music", type: "folder", icon: "music" },
    { name: "Videos", type: "folder", icon: "video" },
    { name: "iTunes", type: "folder", icon: "music" },
    { name: "S06", type: "folder", icon: "folder" },
    { name: "Shadow.and.Bone.S01", type: "folder", icon: "video" },
    { name: "W1", type: "folder", icon: "folder" },
    { name: "Shadow.and.Bone.S02", type: "folder", icon: "video" },
    { name: "This PC", type: "folder", icon: "pc", expanded: true, children: [
      { name: "Windows (C:)", type: "drive", icon: "hdd", size: "256 GB", free: "128 GB" },
      { name: "USB Drive (D:)", type: "drive", icon: "usb", size: "64 GB", free: "32 GB" }
    ]},
    { name: "Network", type: "folder", icon: "network" }
  ],
  
  mainContent: {
    currentLocation: "USB Drive (D:) > installpackage_03",
    files: [
      { name: "commentaryfull_eng_us", type: "folder", date: "23/11/2025 1:10 am", size: "4.2 GB" },
      { name: "commentaryfull_tur_tr", type: "folder", date: "23/11/2025 1:10 am", size: "3.8 GB" },
      { name: "commentarylaunch_eng_us", type: "folder", date: "23/11/2025 1:10 am", size: "1.5 GB" },
      { name: "commentarylaunch_tur_tr", type: "folder", date: "23/11/2025 1:10 am", size: "1.3 GB" },
      { name: "installpackage_00", type: "folder", date: "23/11/2025 1:10 am", size: "2.1 GB" },
      { name: "installpackage_02", type: "folder", date: "23/11/2025 1:10 am", size: "2.4 GB" },
      { name: "installpackage_03", type: "folder", date: "23/11/2025 1:10 am", size: "2.7 GB", active: true },
      { name: "installpackage_05", type: "folder", date: "23/11/2025 1:10 am", size: "3.1 GB" },
      { name: "installpackage_06", type: "folder", date: "23/11/2025 1:10 am", size: "2.9 GB" },
      { name: "installpackage_07", type: "folder", date: "23/11/2025 1:10 am", size: "3.2 GB" },
      { name: "installpackage_08", type: "folder", date: "23/11/2025 1:10 am", size: "2.8 GB" },
      { name: "installpackage_chants", type: "folder", date: "23/11/2025 1:10 am", size: "1.9 GB" },
      { name: "installpackage_licensed", type: "folder", date: "23/11/2025 1:10 am", size: "4.5 GB" }
    ],
    
    copyOperation: {
      source: "superbundlelayout",
      destination: "USB Drive (D:)",
      totalItems: 45,
      completedItems: 2,
      progress: 4,
      speed: "13.9 MB/s",
      currentFile: "cas_01.cas",
      timeRemaining: "About 24 minutes",
      itemsRemaining: 44,
      sizeRemaining: "21.7 GB"
    }
  }
};