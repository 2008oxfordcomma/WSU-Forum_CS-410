//Author: Alyssa Schmidt
//Contributor: Ethan Larson :)
//Date: 11/22/2026


import GroupChatViewInterface from './GroupChatViewInterface.js'

export default class GroupChatView extends GroupChatViewInterface {  
    constructor(){
        super();
        this.page = document.getElementsByTagName('body')[0];
        this.greeting = document.getElementById('greeting');
        this.majorLabel = document.getElementById('majorLabel');
        this.logoutBtn = document.getElementById('logoutBtn');
    }

    render(model) {
        //TODO needs to be modified for current useage, limit it based on groupId aka the look at URL
        // this.renderPosts(model.getPosts());

        //repurposed from groupview (thanks Dre)
        const loggedIn = model.isLoggedIn();
        this.page.hidden = !loggedIn;
        this.greeting.hidden = !loggedIn;
        this.greeting.textContent = loggedIn ? 'Hello ' + model.currentUser.firstName + '!' : '';
        this.majorLabel.textContent = loggedIn ? model.currentUser.major : '';
        this.majorLabel.hidden = !this.majorLabel.textContent;
        
    }

}
