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

      // idk why the following methods are implemented in the regular, but I included them in the interface
     //just in case
     renderProfileSection(profileOptions){
          throw new Error('renderProfileSection is not implemented');
     }
     
     quickLinkIcon(icon){
          throw new Error('quickLinkIcon is not implemented');
     }

     renderTrendingGroups(groups){
          throw new Error('renderTrendingGroups is not implemented');
     }

     renderPosts(posts){
          throw new Error('renderPosts is not implemented');
     }

     postItem(post){
          throw new Error('postItem is not implemented');
     }
     
     createElement(tag, className, text){
          throw new Error('createElement is not implemented');
     }

     panelTitle(text){
          throw new Error('panelTitle is not implemented');
     }
}
