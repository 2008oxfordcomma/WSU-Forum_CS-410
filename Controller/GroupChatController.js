// Author: Ethan Larson
// Date: 11/28/26

import GroupChatControllerInterface from './GroupChatControllerInterface.js'
import ForumModel from '../Model/ForumModel.js'
import GroupChatView from '../View/GroupChatView.js'

class GroupChatController extends GroupChatControllerInterface {
    constructor(model, view) {
        super();
        this.model = model;
        this.view = view;
        this.bindEvents();
        this.model.subscribe(() => this.render());
        this.render();
        this.model.checkSession();
        this.retrieveGroupMessages();
        // this.view.renderGroupTypeOptions(this.model.getGroupTypes());
    }

    //example of binding an event from controller
    bindEvents() {
        this.view.logoutBtn.addEventListener('click', () => {
            this.model.logout();
            this.render();
        });
    }

    //model will need to have these methods reused from GroupModel/HomeModel into GroupChatModel
    //author: Dre Harm
    render() {
        // Ethan and I talked about it in the car on 11/24 and if a logged out person views groups, they go back to the logged out page - Dre
        if (this.model.sessionChecked && !this.model.isLoggedIn()) {
            window.location.href = 'index.html';
            return;
        }
        //doesn't this violate MVC?
        this.view.render(this.model);
    }

    async retrieveGroupMessages(){
        let gpid = new URLSearchParams(window.location.search).get("groupId");
        let messagesAsJson = await this.model.getGroupMessages(gpid);
        console.log("messages =\n" + messagesAsJson);
    }
}

document.addEventListener('DOMContentLoaded', () => new GroupChatController(new ForumModel(), new GroupChatView()));
