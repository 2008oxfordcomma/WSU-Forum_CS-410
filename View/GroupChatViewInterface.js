// Author: Ethan Larson
// Date: 11/28/26

export default class GroupChatViewInterface {

     render(model) {
        throw new Error('render() is not implemented');
    }

    sendMessage(message){
        throw new Error('sendMessage() is not implemented');
    }

    getMessages(group){
        throw new Error('getMessages() is not implemented');
    }
}
