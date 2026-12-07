/**
 * The invite message a new member receives. Shared by the API, which mails it
 * on approval, and the admin panel, which shows it for copying when the mail
 * could not be sent.
 */
export function inviteMail(lang, name, c) {
  if (lang === 'en') {
    return {
      subject: 'Your CTRL account has been approved',
      text: `Dear ${name},\n\nyour application to use the Technology Development Centre of Istria County has been approved.\n\nUsername: ${c.username}\nTemporary password: ${c.password}\n\nActivate your account and set your own password at:\n${c.inviteUrl}\n\nThe link is valid for ${c.expiresInDays} days. We will be in touch with an induction slot.\n\nBest regards,\nCTRL`,
    }
  }
  return {
    subject: 'Vaša prijava u CTRL je odobrena',
    text: `Poštovani/a ${name},\n\nvaša prijava za korištenje Centra za tehnološki razvoj Istarske županije je odobrena.\n\nKorisničko ime: ${c.username}\nPrivremena lozinka: ${c.password}\n\nAktivirajte račun i postavite vlastitu lozinku na:\n${c.inviteUrl}\n\nPoveznica vrijedi ${c.expiresInDays} dana. Javit ćemo vam se s terminom uvodne obuke.\n\nSrdačan pozdrav,\nCTRL`,
  }
}
