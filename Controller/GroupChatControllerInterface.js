// Author: Ethan Larson
// Date: 11/28/26

export default class GroupChatControllerInterface {
    bindEvents() {
        throw new Error('bindEvents() is not implemented');
    }

    render() {
        throw new Error('render() is not implemented');
    }

    retrieveGroupMessages(){
        throw new Error("retrieveGroupMessages() is not implemented");
    }
}
