import{_ as t,j as p}from"./main.2.11.4.js";import{A as l}from"./AddNewConnection.B-Mwgc0F.js";import{t as m}from"./TutorialLink.D8y0XS4F.js";import{A as u}from"./Authorization.BV-DGgND.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.C9G1v9iI.js";import"./Note.B6ILae-G.js";import"./SnackMsg.OauAubmf.js";import"./ConfirmModal.Bz4KtYgl.js";import"./oauthHelper.BYmObZwk.js";import"./BackIcn.BEju_mhR.js";import"./Integrations.DrHsX4dn.js";import"./Table.DP6gyupl.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.Co6H66xM.js";function z({lionDeskConf:o,setLionDeskConf:e,step:r,setStep:n,isInfo:a}){var i;const s=`
    <h4>${t("Get Redirect URI, Client ID and Client Secret","bit-integrations")}</h4>
    <ul>
      <li>${t("Visit","bit-integrations")} <a href="https://developers.liondesk.com/account/apps" target="_blank" rel="noreferrer">${t("LionDesk Apps","bit-integrations")}</a> ${t("to get your credentials.","bit-integrations")}</li>
      <li>${t("Go to LionDesk Developer Center Apps.","bit-integrations")}</li>
      <li>${t("Create a new app and set redirect URI from this form.","bit-integrations")}</li>
      <li>${t("Copy client ID and client secret from LionDesk app.","bit-integrations")}</li>
      <li>${t("Authorize to complete connection.","bit-integrations")}</li>
    </ul>
  `;return p.jsx(u,{config:o,setConfig:e,step:r,setStep:n,isInfo:a,tutorialTitle:"LionDesk",tutorialLinks:((i=m)==null?void 0:i.lionDesk)||{},authDetails:{authType:l.OAUTH2,grantType:"authorization_code",clientAuthentication:"body",authCodeEndpoint:{url:"https://api-v2.liondesk.com/oauth2/authorize",queryParams:{scope:"write read"}},tokenEndpoint:{url:"https://api-v2.liondesk.com/oauth2/token",method:"POST"},refreshTokenUrl:"https://api-v2.liondesk.com/oauth2/token"},noteDetails:{note:s}})}export{z as default};
