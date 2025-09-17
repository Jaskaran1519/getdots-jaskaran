import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    {
      name: "Randall Johnsson",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
      niche: "Photos",
      status: "Active now",
      tag: "",
      link: "https://example.com/users/randall-johnsson",
    },
    {
      name: "Random Michal Folder",
      image: "https://img.icons8.com/fluency/48/folder-invoices.png",
      niche: "Photos",
      status: "Edited 12m ago",
      tag: "12 Files",
      link: "https://example.com/folders/random-michal",
    },
    {
      name: "crative_file_frandkies.jpg",
      image: "https://img.icons8.com/fluency/48/image.png",
      niche: "Photos/Assets",
      status: "Edited 12m ago",
      tag: "",
      link: "https://example.com/files/crative_file_frandkies.jpg",
    },
    {
      name: "Kristinge Karand",
      image: "https://randomuser.me/api/portraits/women/21.jpg",
      niche: "Profile",
      status: "Active 2d ago",
      tag: "",
      link: "https://example.com/users/kristinge-karand",
    },
    {
      name: "files_krande_michelle.avi",
      image: "https://img.icons8.com/fluency/48/video-file.png",
      niche: "Videos",
      status: "Added 12m ago",
      tag: "",
      link: "https://example.com/videos/files_krande_michelle.avi",
    },
    {
      name: "Project Docs",
      image: "https://img.icons8.com/fluency/48/document.png",
      niche: "Docs",
      status: "Edited 1h ago",
      tag: "5 Docs",
      link: "https://example.com/docs/project",
    },
  ];

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    },
  });
}
