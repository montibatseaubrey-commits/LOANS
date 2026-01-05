// Small interactions: vCard generation and download
(function(){
  const phone = '+26775561382';
  const email = 'dzikamaninhlamba@gmail.com';
  const fullName = 'Dzikamani "Dziki" Nhlamba';
  const title = 'Senior Loan Consultant';

  function makeVCard(){
    const v = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${fullName}`,
      `N:Nhlamba;Dzikamani;Dziki;;`,
      `ORG:Independent Loan Consultant`,
      `TITLE:${title}`,
      `TEL;TYPE=CELL:${phone}`,
      `EMAIL;TYPE=INTERNET:${email}`,
      'END:VCARD'
    ].join('\r\n');
    return v;
  }

  function downloadVCard(filename='dziki-nhlamba.vcf'){
    const vcard = makeVCard();
    const blob = new Blob([vcard], {type:'text/vcard'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1500);
  }

  document.addEventListener('DOMContentLoaded', function(){
    const btn = document.getElementById('download-vcard');
    if(btn) btn.addEventListener('click', function(){
      downloadVCard();
    });

    // Small enhancement: swap placeholder image if not provided
    const profile = document.querySelector('.profile-img');
    if(profile && profile.getAttribute('src').includes('profile-placeholder.png')){
      // show initials when real image missing (progressive enhancement)
      profile.alt = 'Profile placeholder (replace with real photo)';
    }
  });

})();