use candid::Principal;
use ic_cdk::{api::msg_caller, query, update};

use crate::{state::{Chat, MessageList}, types::{Message, MessageResp}, CHAT_MAP, COMPANY_MAP, MESSAGE_MAP, TALENT_MAP};


// create chat done (except for markread)
// get chats () done
// send message (chat_id,message)
// get messages done

#[update]
pub fn create_chat_by_talent(user2:Principal,msg:String)->Result<String,String>{
    let talent_exists = TALENT_MAP.with(|map| map.borrow().contains_key(&msg_caller()));

    if !talent_exists{
        return Err("Please Register as talent first".to_string());
    }

    let company_exists = COMPANY_MAP.with(|map| map.borrow().contains_key(&user2));
    if !company_exists{
        return Err("Invalid company".to_string());
    }

    let chat_id=format!("t_{}_c_{}",msg_caller().to_text(),user2.to_text());

    let chat= CHAT_MAP.with(|map| map.borrow().get(&chat_id.clone()));

    match chat{
        Some(_)=>{
            //mark all as read
            let new_message:Message=Message { 
                read: false, 
                sender: format!("t_{}",msg_caller().to_text()), 
                msg: msg 
            };
            let message_list=MESSAGE_MAP.with(|map| map.borrow().get(&chat_id.clone()));
            let mut new_list=vec![];

            match message_list{
                Some(list_val)=>{

                    for mess in list_val.messages{
                        if mess.sender!=new_message.sender && !mess.read{
                            new_list.push(Message{
                                read:true,
                                sender:mess.sender.clone(),
                                msg:mess.msg
                            });
                        }else{
                            new_list.push(mess);
                        }
                    };

                    new_list.push(new_message);

                    MESSAGE_MAP.with(|map| map.borrow_mut().insert(chat_id.clone(),MessageList{
                        chat_id:chat_id,
                        messages:new_list
                    }));

                    return Ok("Message sent successfully".to_string())
                },
                None=>{
                    return Err("cannot find messages for this chat".to_string());
                }
            }
        },
        None=>{
            let new_chat:Chat=Chat { 
                id: chat_id.clone(), 
                user1: format!("t_{}",msg_caller().to_text()), 
                user2: format!("c_{}",user2.to_text()) 
            };
            let new_message:Message=Message { 
                read: false, 
                sender: format!("t_{}",msg_caller().to_text()), 
                msg: msg 
            };
            let mut new_list=vec![];
            new_list.push(new_message.clone());

            let new_message_list:MessageList=MessageList { 
                chat_id:chat_id.clone() , 
                messages: new_list
            };

            CHAT_MAP.with(|map| map.borrow_mut().insert(chat_id.clone(),new_chat));
            MESSAGE_MAP.with(|map| map.borrow_mut().insert(chat_id,new_message_list));

            return Ok("Message sent successfully".to_string())
        }
    }
}

#[update]
pub fn create_chat_by_company(user2:Principal,msg:String)->Result<String,String>{
    let talent_exists = TALENT_MAP.with(|map| map.borrow().contains_key(&user2));

    if !talent_exists{
        return Err("Invalid talent".to_string());
    }

    let company_exists = COMPANY_MAP.with(|map| map.borrow().contains_key(&msg_caller()));
    if !company_exists{
        return Err("Please register as company first".to_string());
    }

    let chat_id=format!("c_{}_t_{}",msg_caller().to_text(),user2.to_text());

    let chat= CHAT_MAP.with(|map| map.borrow().get(&chat_id.clone()));

    match chat{
        Some(_)=>{
            //mark all as read
            let new_message:Message=Message { 
                read: false, 
                sender: format!("c_{}",msg_caller().to_text()), 
                msg: msg 
            };
            let message_list=MESSAGE_MAP.with(|map| map.borrow().get(&chat_id.clone()));
            let mut new_list=vec![];

            match message_list{
                Some(list_val)=>{

                    for mess in list_val.messages{
                        if mess.sender!=new_message.sender && !mess.read{
                            new_list.push(Message{
                                read:true,
                                sender:mess.sender.clone(),
                                msg:mess.msg
                            });
                        }else{
                            new_list.push(mess);
                        }
                    };

                    new_list.push(new_message);

                    MESSAGE_MAP.with(|map| map.borrow_mut().insert(chat_id.clone(),MessageList{
                        chat_id:chat_id,
                        messages:new_list
                    }));

                    return Ok("Message sent successfully".to_string())
                },
                None=>{
                    return Err("cannot find messages for this chat".to_string());
                }
            }
        },
        None=>{
            let new_chat:Chat=Chat { 
                id: chat_id.clone(), 
                user1: format!("c_{}",msg_caller().to_text()), 
                user2: format!("t_{}",user2.to_text()) 
            };
            let new_message:Message=Message { 
                read: false, 
                sender: format!("c_{}",msg_caller().to_text()), 
                msg: msg 
            };
            let mut new_list=vec![];
            new_list.push(new_message.clone());

            let new_message_list:MessageList=MessageList { 
                chat_id:chat_id.clone() , 
                messages: new_list
            };

            CHAT_MAP.with(|map| map.borrow_mut().insert(chat_id.clone(),new_chat));
            MESSAGE_MAP.with(|map| map.borrow_mut().insert(chat_id,new_message_list));

            return Ok("Message sent successfully".to_string())
        }
    }
}

#[query]
pub fn get_chats(user_type:String)->Vec<Chat>{
    if user_type!="c" && user_type!="t"{
        return vec![];
    };
    let user_id=format!("{}_{}",user_type,msg_caller().to_text());

    let mut chat_list:Vec<Chat>=vec![];

    CHAT_MAP.with(|chats| {
        for chat in chats.borrow().values(){
            if chat.user1==user_id || chat.user2==user_id{
                chat_list.push(chat);
            }
        }
    });

    return chat_list;
}

#[query]
pub fn get_unread(chat_id:String, user_type:String)->u32{

    if user_type!="c" && user_type!="t"{
        return 0
    };

    let user_id=format!("{}_{}",user_type,msg_caller().to_text());

    let is_participant = CHAT_MAP.with(|map| {
        map.borrow().get(&chat_id)
            .map(|chat| chat.user1 == user_id || chat.user2 == user_id)
            .unwrap_or(false)
    });

    if !is_participant {
        return 0
    }


    let chat_messages=MESSAGE_MAP.with(|map| map.borrow().get(&chat_id));

    match chat_messages {
        Some(val)=>{
            let mut unread=0;
            for message in val.messages.clone(){
                if message.sender!=user_id && !message.read{
                    unread+=1;
                }
            }
            return unread
        },
        None=> return 0
    }
}

#[query]
pub fn get_chat_messages(chat_id:String, user_type:String)->MessageResp{

    if user_type!="c" && user_type!="t"{
        return MessageResp{
            unread:0,
            messages:vec![]
        };
    };

    let user_id=format!("{}_{}",user_type,msg_caller().to_text());

    let is_participant = CHAT_MAP.with(|map| {
        map.borrow().get(&chat_id)
            .map(|chat| chat.user1 == user_id || chat.user2 == user_id)
            .unwrap_or(false)
    });

    if !is_participant {
        return MessageResp{
            unread:0,
            messages:vec![]
        }
    }

    let chat_messages=MESSAGE_MAP.with(|map| map.borrow().get(&chat_id));

    match chat_messages {
        Some(val)=>{
            let mut unread=0;
            for message in val.messages.clone(){
                if message.sender!=user_id && !message.read{
                    unread+=1;
                }
            }
            return MessageResp{
                messages:val.messages,
                unread:unread
            }
        },
        None=> return MessageResp{
            unread:0,
            messages:vec![]
        }
    }
}

#[update]
pub fn send_message(chat_id:String,text:String,user_type:String)->Result<String,String>{
    if user_type!="c" && user_type!="t"{
        return Err("Invalid user type".to_string());
    };

    let user_id=format!("{}_{}",user_type,msg_caller().to_text());

    let is_participant = CHAT_MAP.with(|map| {
        map.borrow().get(&chat_id)
            .map(|chat| chat.user1 == user_id || chat.user2 == user_id)
            .unwrap_or(false)
    });

    if !is_participant {
        return Err("Cannot send message to someone else's chat".to_string());
    }

    let chat= CHAT_MAP.with(|map| map.borrow().get(&chat_id.clone()));

    match chat{
        Some(_)=>{
            let new_message=Message{
                read:false,
                sender:user_id.clone(),
                msg:text
            };
            let message_list=MESSAGE_MAP.with(|map| map.borrow().get(&chat_id.clone()));
            let mut new_list=vec![];

            match message_list{
                Some(list_val)=>{
                    for msg in list_val.messages{
                        if msg.sender!=user_id && !msg.read{
                            new_list.push(Message{
                                read:true,
                                sender:msg.sender.clone(),
                                msg:msg.msg
                            });
                        }else{
                            new_list.push(msg);
                        }
                    };
                    new_list.push(new_message);
                    MESSAGE_MAP.with(|map| map.borrow_mut().insert(chat_id.clone(),MessageList{
                        chat_id:chat_id,
                        messages:new_list
                    }));

                    return Ok("message sent".to_string());

                },
                None=>return Err("Invalid chat".to_string())
            }
        },
        None=>return Err("Invalid chat id".to_string())
    }
}