// Author: Dre Harm
// Date: 11/24/26

import GroupsControllerInterface from './GroupsControllerInterface.js'
import ForumModel from '../Model/ForumModel.js'
import GroupsView from '../View/GroupsView.js'

class GroupsController extends GroupsControllerInterface {
    constructor(model, view) {
        super();
        this.model = model;
        this.view = view;

        this.bindEvents();
        this.view.renderGroupTypeOptions(this.model.getGroupTypes());
        this.model.subscribe(() => this.render());
        this.render();
        this.model.checkSession();
    }

    // if I was smarter and had time, I'd make this stuff into a reusable component but I'm just copy and pasting what we've already done
    bindEvents() {
        this.view.logoutBtn.addEventListener('click', () => this.model.logout());

        this.view.createGroupBtn.addEventListener('click', () => this.model.openModal('createGroup'));

        this.view.createGroupModal.addEventListener('click', (e) => {
            if (e.target === this.view.createGroupModal) this.model.closeModal();
        });

        this.view.createGroupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const worked = await this.model.createGroup(this.view.getCreateGroupFormData());
            if (worked) this.view.clearCreateGroupForm();
        });

        this.view.grid.addEventListener('click', (e) => { // since the cards keep getting redrawn we just look at the grid to check what was clicked
            const joinButton = e.target.closest('[data-join-group]');
            const leaveButton = e.target.closest('[data-leave-group]');
            const card = e.target.closest('[data-group-id]');
            
            if (joinButton) this.model.joinGroup(Number(joinButton.dataset.joinGroup));
            else if (leaveButton) this.model.leaveGroup(Number(leaveButton.dataset.leaveGroup));
            else if (card) this.view.goToGroupChat(card.dataset.groupId);
        });

        this.view.filters.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') this.model.setGroupFilter(e.target.textContent);
        });
        
        // i want the list to update after every letter so we have to trigger the search every time there is a change
        this.view.search.addEventListener('input', () => this.model.setGroupSearch(this.view.search.value));
        
    }

    render() {
        // Ethan and I talked about it in the car on 11/24 and if a logged out person views groups, they go back to the logged out page - Dre
        if (this.model.sessionChecked && !this.model.isLoggedIn()) {
            this.view.goToHomePage();
            return;
        }
        this.view.render(this.model);
    }
}

document.addEventListener('DOMContentLoaded', () => new GroupsController(new ForumModel(), new GroupsView()));