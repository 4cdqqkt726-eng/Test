/**
 * Создаёт форму обратной связи в Google Forms.
 * Запустите функцию createFeedbackForm() в редакторе Apps Script.
 * После выполнения ссылки на форму появятся в журнале (Ctrl+Enter → Журнал).
 */
function createFeedbackForm() {
  var form = FormApp.create('Обратная связь');

  form.addParagraphTextItem()
    .setTitle('Ваше имя')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Что понравилось, было полезно')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Что стоит улучшить в следующий раз')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Что будете использовать в работе')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Какие ещё есть идеи, предложения')
    .setRequired(true);

  Logger.log('✅ Форма создана!');
  Logger.log('Редактировать: ' + form.getEditUrl());
  Logger.log('Заполнить:     ' + form.getPublishedUrl());
}
