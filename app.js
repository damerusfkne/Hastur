const layer=document.querySelector('[data-chat-layer]');
const panel=layer?.querySelector('.chat-panel');
const messagesElement=document.querySelector('[data-chat-messages]');
const form=document.querySelector('[data-chat-form]');
const input=document.querySelector('[data-chat-input]');
const sendButton=document.querySelector('[data-chat-send]');
const quickPrompts=document.querySelector('[data-quick-prompts]');
const conversation=[];
let busy=false;

function openChat(){if(!layer)return;layer.hidden=false;document.body.classList.add('chat-open');window.setTimeout(()=>input?.focus(),50)}
function closeChat(){if(!layer)return;layer.hidden=true;document.body.classList.remove('chat-open')}
document.querySelectorAll('[data-open-chat]').forEach(button=>button.addEventListener('click',openChat));
document.querySelectorAll('[data-close-chat]').forEach(button=>button.addEventListener('click',closeChat));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&layer&&!layer.hidden)closeChat()});

function appendMessage(role,text,loading=false){
  const wrapper=document.createElement('div');
  wrapper.className=`chat-message ${role}${loading?' loading':''}`;
  if(role==='assistant'){const avatar=document.createElement('span');avatar.textContent='H';wrapper.appendChild(avatar)}
  const paragraph=document.createElement('p');paragraph.textContent=text;wrapper.appendChild(paragraph);
  messagesElement?.appendChild(wrapper);messagesElement?.scrollTo({top:messagesElement.scrollHeight,behavior:'smooth'});return wrapper;
}
function setBusy(value){busy=value;if(sendButton)sendButton.disabled=value;if(input)input.disabled=value}

function localFallbackReply(message){
  const text=message.toLocaleLowerCase('pt-BR');
  if(/crack|pirata|pirataria|burlar|ativar sem licença/.test(text))return 'O Hastur só realiza ativações com licença válida. Não há suporte para cracks, pirataria ou bypass de licença. Para uma instalação legítima, fale pelo WhatsApp (92) 99312-5244.';
  if(/tela|bateria|teclado quebr|placa|solda|peça|não liga/.test(text))return 'O atendimento é exclusivo para software e sistemas; não são feitos reparos físicos ou troca de peças. Se o equipamento liga e o problema acontece dentro do Windows, descreva o erro para verificarmos o lado de software.';
  if(/lento|lentidão|trav|demora|iniciar/.test(text))return 'Para lentidão, os serviços mais prováveis são diagnóstico, otimização de inicialização e limpeza de arquivos temporários. Isso começou depois de alguma instalação ou atualização? Para agendar, fale com Hastur no WhatsApp (92) 99312-5244.';
  if(/format|windows|tela azul|update|atualiza/.test(text))return 'O Hastur realiza formatação, instalação e restauração do Windows, correção do Windows Update e diagnóstico de tela azul pelo lado de software. Há arquivos importantes que precisam de backup antes do atendimento?';
  if(/jogo|steam|epic|xbox|launcher/.test(text))return 'Há suporte para instalação de jogos, configuração de launchers e correção de erros de inicialização ou compatibilidade. Informe o nome do jogo e a mensagem de erro. Ativações somente com licença válida.';
  if(/vírus|virus|malware|adware|antivírus/.test(text))return 'O serviço inclui configuração de antivírus e varredura de malware ou adware. Evite acessar contas ou digitar senhas até a verificação. Para agendar, chame no WhatsApp (92) 99312-5244.';
  if(/domicílio|domicilio|casa|endereço|endereco|local|onde/.test(text))return 'O atendimento pode ser a domicílio ou no local, na Rua Rio Caçador, 03. As duas opções exigem agendamento pelo WhatsApp (92) 99312-5244.';
  return 'Posso orientar sobre Windows, jogos, programas, drivers, segurança e configurações. Descreva o erro e diga quando ele começou. Para orçamento e agendamento, fale com Hastur no WhatsApp (92) 99312-5244.';
}

async function sendMessage(rawMessage){
  const message=rawMessage.trim();if(!message||busy)return;
  openChat();setBusy(true);quickPrompts?.setAttribute('hidden','');appendMessage('user',message);
  conversation.push({role:'user',content:message});const loadingMessage=appendMessage('assistant','Analisando',true);
  try{
    const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:conversation.slice(-10)})});
    const data=await response.json().catch(()=>({}));if(!response.ok||typeof data.reply!=='string')throw new Error('Falha no atendimento');
    loadingMessage.remove();appendMessage('assistant',data.reply);conversation.push({role:'assistant',content:data.reply});
  }catch{
    loadingMessage.remove();const fallback=localFallbackReply(message);appendMessage('assistant',fallback);conversation.push({role:'assistant',content:fallback});
  }finally{setBusy(false);input?.focus()}
}

form?.addEventListener('submit',event=>{event.preventDefault();if(!input)return;const message=input.value;input.value='';input.style.height='auto';sendMessage(message)});
input?.addEventListener('input',()=>{input.style.height='auto';input.style.height=`${Math.min(input.scrollHeight,110)}px`});
input?.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();form?.requestSubmit()}});
quickPrompts?.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>sendMessage(button.textContent||'')));
panel?.addEventListener('click',event=>event.stopPropagation());
