import{_ as t,j as l}from"./main.2.11.4.js";import{A as s}from"./AddNewConnection.B-Mwgc0F.js";import{t as u}from"./TutorialLink.D8y0XS4F.js";import{A as m}from"./Authorization.BV-DGgND.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.C9G1v9iI.js";import"./Note.B6ILae-G.js";import"./SnackMsg.OauAubmf.js";import"./ConfirmModal.Bz4KtYgl.js";import"./oauthHelper.BYmObZwk.js";import"./BackIcn.BEju_mhR.js";import"./Integrations.DrHsX4dn.js";import"./Table.DP6gyupl.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.Co6H66xM.js";function U({pCloudConf:i,setPCloudConf:r,step:e,setStep:a,isInfo:n}){var o;const p=`
    <h4>${t("PCloud OAuth setup","bit-integrations")}</h4>
    <ul>
      <li>${t("Visit","bit-integrations")} <a href="https://docs.pcloud.com/my_apps/" target="_blank" rel="noreferrer">${t("pCloud My Applications","bit-integrations")}</a> ${t("to get your credentials.","bit-integrations")}</li>
      <li>${t("Create an app from PCloud API apps.","bit-integrations")}</li>
      <li>${t("Set the redirect URI exactly as shown below.","bit-integrations")}</li>
      <li>${t("Use your app Client ID and Client Secret to authorize.","bit-integrations")}</li>
    </ul>
  `;return l.jsx(m,{config:i,setConfig:r,step:e,setStep:a,isInfo:n,tutorialTitle:"pCloud",tutorialLinks:((o=u)==null?void 0:o.pCloud)||{},authDetails:{authType:s.OAUTH2,grantType:"authorization_code",clientAuthentication:"body",authCodeEndpoint:{url:"https://my.pcloud.com/oauth2/authorize"},tokenEndpoint:{url:"https://api.pcloud.com/oauth2_token",method:"POST"},refreshTokenUrl:"https://api.pcloud.com/oauth2_token"},noteDetails:{note:p}})}export{U as default};
