import{_ as i,j as b}from"./main.2.11.3.js";import{b as h}from"./react-router.Cjqp88X1.js";import{A as f}from"./AddNewConnection.D35AYo7S.js";import{t as c}from"./TutorialLink.atSNv4Jz.js";import{A}from"./Authorization.D2ZQnfGa.js";import{a as y}from"./RapidmailCommonFunc.CjpIQhCK.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.Cl09bAnj.js";import"./Note.DCcgeMAv.js";import"./SnackMsg.BDiUTalL.js";import"./ConfirmModal.7lUt-Rgl.js";import"./oauthHelper.CJcUVO6J.js";import"./BackIcn.DlV9GUug.js";import"./Integrations.J8kHJbS4.js";import"./Table.SMhLZ7Q3.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ztlGoH54.js";function H({rapidmailConf:t,setRapidmailConf:o,step:n,setstep:r,setIsLoading:e,setSnackbar:p,isInfo:m}){var a;const l=h.useCallback(s=>{s===2&&!(t!=null&&t.default)&&y(t,o,e),r(s)},[t,o,e,p,r]),u=`
    <h4>${i("Step of creating username and password:","bit-integrations")}</h4>
    <ul>
      <li>${i("Goto","bit-integrations")}Goto <a href="https://my.rapidmail.com/api/v3/userlist.html#/">Generate API User</a> and create an api user.</li>
      <li>${i("Copy the <b>Username</b> and paste into <b>Username</b> field of your authorization form.","bit-integrations")}</li>
      <li>${i("Copy the <b>Password</b> and paste into <b>Password</b> field of your authorization form.","bit-integrations")}</li>
      <li>${i("Finally, click <b>Authorize</b> button.","bit-integrations")}</li>
  </ul>
  `;return b.jsx(A,{config:t,setConfig:o,step:n,setStep:l,isInfo:m,tutorialTitle:"Rapidmail",tutorialLinks:((a=c)==null?void 0:a.rapidmail)||{},authDetails:{authType:f.BASIC_AUTH,apiEndpoint:"https://apiv3.emailsys.net/v1/apiusers",method:"GET",ssl_verify:!1},noteDetails:{note:u}})}export{H as default};
