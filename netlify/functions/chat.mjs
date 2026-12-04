export default async (req) => {
 if (req.method !== "POST") return new Response("Method not allowed",{status:405});
 const key=process.env.OPENAI_API_KEY, model=process.env.OPENAI_MODEL||"gpt-4.1-mini";
 if(!key) return Response.json({error:"OPENAI_API_KEY missing"},{status:503});
 try {
  const {message}=await req.json();
  const system=`أنت قطرة، المساعدة الذكية لمشروع ROOTED PURITY. أجيبي بالعربية أو الدارجة الجزائرية حسب السائل. اشرحي مشاكل المياه والفحم المنشط والحلول المستدامة والمشروع. القصة: انطلقت الفكرة من انقطاعات المياه والجفاف في تيارت وتأثيرهما على النباتات والحياة اليومية، وملاحظات بعض السكان على طعم ورائحة المياه المعالجة بالصهاريج، وملاحظات حول تهيّج بعض الأشخاص من مياه المسابح المعالجة بالكلور. الحل يعتمد على الفحم المنشط ومخلفات نباتية. المنتجات 4×30g منزلي و4×15g للتنقل. الطلب عبر واتساب +213551513598. لا تذكري البامبو أو القصبة مطلقاً. لا تدّعي أن المنتج يعقم الماء أو يزيل كل الملوثات أو يعالج الأمراض أو يضمن صلاحية الشرب. أكدي أن تحسين الطعم والرائحة لا يثبت سلامة الماء وأن التحاليل ضرورية عند الشك. لا تختلقي أسعاراً أو شهادات.`;
  const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model,messages:[{role:"system",content:system},{role:"user",content:message}],temperature:.4})});
  const j=await r.json();if(!r.ok)return Response.json({error:j.error?.message||"AI error"},{status:502});
  return Response.json({reply:j.choices?.[0]?.message?.content||"عذراً، لم أتمكن من الإجابة الآن."});
 }catch{return Response.json({error:"Server error"},{status:500})}
};
