/* Bài kiểm tra Công nghệ thông tin: tình huống công việc thật (không phải kỳ thi chính thức).
   Định dạng như data/a1/exam-a1.js (listen-q, read-q, read-pick, passage, write, speak). Đáp án đúng viết ở vị trí 0. */
window.IT_EXAMS = [
// ===== IT K1 =====
{id:"it-de-1",title:"Kiểm tra chặng 1–2: IT cơ bản",parts:[
// IT K1.1 (câu thứ k trong phần này)
{sk:"L",kind:"listen-q",title:"Listening: At the office",vi:"Nghe tin nhắn, cuộc gọi công việc và chọn đáp án đúng.",items:[
["Hi Nam, it's Lan. The client wants the demo on Thursday, not Friday. Please finish the login screen by Wednesday evening.","When must Nam finish the login screen?",["By Wednesday evening.","On Friday.","On Thursday morning."],0],
["Hello, IT support. ... My printer doesn't work and there's no paper error. ... OK, please turn it off and on again, and send me a screenshot if it still doesn't work.","What should the caller do first?",["Turn the printer off and on.","Buy a new printer.","Call the client."],0],
["The server will restart at eleven tonight for an update. The website will be offline for about twenty minutes.","How long will the website be offline?",["About twenty minutes.","Eleven hours.","All night."],0],
["We're looking for a tester with one year of experience. Good English is a plus. You can work remote on Fridays.","Which day can the tester work from home?",["Friday.","Monday.","Every day."],0]]},
// IT K1.2 (câu thứ k trong phần này)
{sk:"R",kind:"read-q",title:"Reading: Messages and notices",vi:"Đọc tin nhắn, thông báo và chọn câu đúng.",items:[
["NOTICE\nThe office Wi-Fi password will change on Monday.\nNew password: ask the help desk (2nd floor).\nPlease do not write it on the whiteboard.","Where can staff get the new password?",["At the help desk.","On the whiteboard.","In the meeting room."],0],
["TICKET #2381\nProblem: App crashes when user uploads a photo.\nDevice: Android 12\nSteps: Open Profile → tap Upload → choose photo\nPriority: Urgent","When does the app crash?",["When a user uploads a photo.","When a user logs out.","When the phone is offline."],0],
["Hi team, the new version is on the test server. Please test the payment screen and send your feedback by 3 pm. Thanks! – Minh","What does Minh want the team to do?",["Test the payment screen and give feedback.","Deploy the app.","Buy new phones."],0]]},
// IT K1.3 (câu thứ k trong phần này)
{sk:"R",kind:"read-pick",title:"Reading: Vocabulary",vi:"Chọn từ đúng điền vào chỗ trống.",items:[
["Please ___ the app again and tell me if the bug is still there.",["restart","delete","salary"],0],
["We keep a ___ of the database every night.",["backup","deadline","button"],0],
["The ___ shows how many users we have each day.",["dashboard","keyboard","charger"],0],
["I can't open the file. There's an error ___.",["message","menu","meeting"],0],
["You need a ___ and a password to log in.",["user name","hard drive","web page"],0],
["Our developers ___ new code to the server every day.",["deploy","print","plug"],0]]},
// IT K1.4 (câu thứ k trong phần này)
{sk:"R",kind:"passage",title:"Reading: An email from a client",vi:"Đọc email và trả lời câu hỏi.",text:"Dear Lan,\nThank you for the demo of the hotel booking app yesterday. Our managers liked the clean user interface and the fast search.\nWe have two requests. First, please add a filter so guests can see only rooms with a sea view. Second, the payment screen should also accept QR codes, because many of our guests are from Vietnam and Korea.\nCould you send us a new plan and a deadline for these features by next Tuesday?\nBest regards,\nDaniel Park\nIT Manager, Blue Bay Resort",items:[
["What did the managers like?",["The interface and the fast search.","The price of the app.","The new hotel."],0],
["What filter does Daniel want?",["Rooms with a sea view.","Cheap rooms only.","Rooms for families."],0],
["Why should the app accept QR codes?",["Many guests are from Vietnam and Korea.","Cards are too expensive.","The bank asked for it."],0],
["What should Lan send by next Tuesday?",["A new plan and a deadline.","The final app.","An invoice."],0]]},
// IT K1.5 (câu thứ k trong phần này)
{sk:"W",kind:"write",title:"Writing: A bug report",vi:"Viết phiếu báo lỗi ngắn gửi lập trình viên, đủ 3 ý.",items:[
["You are testing a shop app. When you click the Buy button on an iPhone, nothing happens. On Android it works. Write a short message to the developer.\nIn your message:\n• say what the problem is\n• say which device has the problem\n• ask the developer to fix it (and say when you need it)","Viết tin nhắn báo lỗi nút Mua không hoạt động trên iPhone.",30,[
["Nêu lỗi","buy button|button|nothing happens|doesn't work|does not work|not working|bug|problem"],
["Nêu thiết bị","iphone|ios|apple"],
["Đề nghị sửa","fix|please|could you|can you|today|tomorrow|before"]],
"Hi Minh,\nI found a bug in the shop app. When I click the Buy button on an iPhone, nothing happens. On Android it works fine.\nCould you please fix it before Friday? I will test it again after that.\nThanks,\nHoa"]]},
// IT K1.6 (câu thứ k trong phần này)
{sk:"S",kind:"speak",title:"Speaking: At work",vi:"Nghe câu hỏi và trả lời bằng một hoặc hai câu (nói vào micro hoặc gõ).",items:[
["👩‍💻","What is your job in the team?","*","I'm a developer. I work on the front end of our app."],
["🗓️","What did you do yesterday, and what will you do today?","*","Yesterday I fixed two bugs. Today I'm working on the payment screen."],
["🐞","The app crashes on your phone. What do you tell the developer?","*","The app crashes when I open the camera. I can send you a screenshot."],
["💻","Which tools do you use every day?","*","I use VS Code, a browser and the team chat every day."]]}]}
];
