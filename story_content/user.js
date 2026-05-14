window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  // Build the message
var to = "DCochran@sblhs.org";
var subject = "I escaped!";
var body = 
"Hi Dena,%0D%0A%0D%0A" +
"This is [INSERT NAME]. I successfully escaped the Fetal Monitoring Escape Room!";

// Construct the URL
var mailtoLink = "mailto:" + to +
                 "?subject=" + encodeURIComponent(subject) +
                 "&body=" + body;

// Open the device's preferred email app
window.location.href = mailtoLink;

}

};
