import{j as n,_ as t}from"./main.2.11.3.js";import{A as p}from"./AddNewConnection.D35AYo7S.js";import{t as l}from"./TutorialLink.atSNv4Jz.js";import{A as m}from"./Authorization.D2ZQnfGa.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.Cl09bAnj.js";import"./Note.DCcgeMAv.js";import"./SnackMsg.BDiUTalL.js";import"./ConfirmModal.7lUt-Rgl.js";import"./oauthHelper.CJcUVO6J.js";import"./BackIcn.DlV9GUug.js";import"./Integrations.J8kHJbS4.js";import"./Table.SMhLZ7Q3.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ztlGoH54.js";const u=`
    <h4>${t("Steps to connect Follow Up Boss:","bit-integrations")}</h4>
    <ul>
      <li>${t("In Follow Up Boss, go to <b>Admin</b> > <b>API</b>.","bit-integrations")}</li>
      <li>${t("Create an API key, or copy the key that you have.","bit-integrations")}</li>
      <li>${t("Paste the API key into <b>Username</b>. Keep <b>Password</b> empty.","bit-integrations")}</li>
      <li>${t("The API key has the same access as its user. Use the key of the account owner or an admin to use every action.","bit-integrations")}</li>
    </ul>
  `;function _({followUpBossConf:i,setFollowUpBossConf:e,step:s,setstep:r,isInfo:a}){var o;return n.jsx(m,{config:i,setConfig:e,step:s,setStep:r,isInfo:a,tutorialTitle:"Follow Up Boss",tutorialLinks:((o=l)==null?void 0:o.followUpBoss)||{},authDetails:{authType:p.BASIC_AUTH,apiEndpoint:"https://api.followupboss.com/v1/identity",method:"GET",allowEmptyPassword:!0},noteDetails:{note:u}})}export{_ as default};
