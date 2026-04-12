import { NextResponse } from "next/server";
import {
  SystemMessage,
  HumanMessage,
  AIMessage,
} from "@langchain/core/messages";
import sys from "@/utils/data";
import llm from "@/utils/B-AI";

export async function POST(request) {
  const { prompt } = await request.json();
 
  const messages = [
    new SystemMessage(sys),
  ];
  messages.push(new HumanMessage(prompt));
  try{

      const response = await llm.invoke(messages);
      const AI=response.content;
      messages.push(new AIMessage(AI));
      
      return NextResponse.json({
          role:"assistant",
          content:AI
        });
    }
    catch(e){
        return NextResponse.json({
            role:"assistent",content:"B-AI is in trouble ! Please try again later"
        })
    }
}
