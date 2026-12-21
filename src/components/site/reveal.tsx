"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
/** Content is visible in server HTML. Entrance effects run once on entering the viewport. */
export function Reveal({children,delay=0,y=28,className,as="div"}:{children:ReactNode;delay?:number;y?:number;className?:string;as?:"div"|"section"|"li"|"article"}){
 const reduce=useReducedMotion();const Tag=motion[as];
 return <Tag className={className} initial={false} whileInView={reduce?undefined:{opacity:[0,1],y:[y,0]}} viewport={{once:true,amount:.1}} transition={{duration:.65,delay:Math.min(delay,.35),ease:[.22,1,.36,1]}}>{children}</Tag>;
}

