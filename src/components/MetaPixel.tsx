export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "2128410207841665";

/**
 * Meta Pixel base code, rendered inside <head>. The PageView is queued immediately;
 * fbevents.js itself downloads after the page has loaded so it does not delay LCP.
 * Every phone and WhatsApp link on the site sends a Contact event; forms send Lead (see trackLead).
 */
export function MetaPixel() {
  if (!META_PIXEL_ID) return null;

  const code = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
function load(){t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}
if(b.readyState==='complete')load();else f.addEventListener('load',load,{once:!0})}
(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');
document.addEventListener('click',function(e){
var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;
var h=a.getAttribute('href'),m=/^tel:/i.test(h)?'phone':/\\/\\/(wa\\.me|api\\.whatsapp\\.com)\\//i.test(h)?'whatsapp':'';
if(m)fbq('track','Contact',{content_name:m,content_category:location.pathname});},true);`;

  return <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: code }} />;
}
