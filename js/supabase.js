(function () {
  'use strict';

  var projectUrl = 'https://xuzbxpygskbtnbnyfyrk.supabase.co';
  var publishableKey = 'sb_publishable_V1kdfwOdqRH-iUxbUUzUGA_IeyhlOpf';

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('Supabase SDK failed to load.');
    return;
  }

  window.supabaseClient = window.supabase.createClient(projectUrl, publishableKey);

  fetch(projectUrl + '/auth/v1/health', {
    headers: { apikey: publishableKey }
  }).then(function (response) {
    if (!response.ok) throw new Error('Supabase health check failed (' + response.status + ').');
    console.log('Supabase connected successfully!');
  }).catch(function (error) {
    console.error('Supabase connection check failed:', error);
  });
})();