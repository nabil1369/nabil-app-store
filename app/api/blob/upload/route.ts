import {handleUpload,type HandleUploadBody} from "@vercel/blob/client";
import {NextResponse} from "next/server";
import {getSession} from "@/lib/auth";
export async function POST(request:Request){
  const session=await getSession();if(!session)return NextResponse.json({error:"Unauthorized"},{status:401});
  const body=(await request.json()) as HandleUploadBody;
  try{
    const jsonResponse=await handleUpload({
      body,request,
      onBeforeGenerateToken:async(pathname)=>{
        if(!pathname.startsWith("apk/")||!pathname.toLowerCase().endsWith(".apk"))throw new Error("Only APK uploads are allowed.");
        return {allowedContentTypes:["application/vnd.android.package-archive","application/octet-stream","application/zip"],maximumSizeInBytes:500*1024*1024,addRandomSuffix:true,tokenPayload:JSON.stringify({adminId:session.adminId})};
      },
      onUploadCompleted:async()=>{}
    });
    return NextResponse.json(jsonResponse);
  }catch(e){console.error(e);return NextResponse.json({error:e instanceof Error?e.message:"Upload token error"},{status:400});}
}
