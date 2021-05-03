
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    
    view.consumables = DB.consumable_catalogue.all();
  
}

function saveConsumable() {
    view.consumable.name = view.selected_item.name;
    view.consumable.save();
    return dismiss();
}

function deleteConsumable() {
    view.consumable.destroy();
    return dismiss();
}