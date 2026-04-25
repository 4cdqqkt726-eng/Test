/**
 * Создаёт форму «Обратная связь — Мастер-класс Storch» в Google Forms.
 * Запустите функцию createStorchFeedbackForm() в редакторе Apps Script.
 * После выполнения ссылки на форму появятся в журнале (Ctrl+Enter → Журнал).
 */
function createStorchFeedbackForm() {
  var form = FormApp.create('Обратная связь — Мастер-класс Storch');

  // ── БЛОК 1: Общее ──────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 1: Общее');

  form.addTextItem()
    .setTitle('Ваше имя')
    .setRequired(false);

  // ── БЛОК 2: Для торгового персонала ───────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 2: Для торгового персонала');

  form.addParagraphTextItem()
    .setTitle('➕ Что прошло хорошо в работе торговой команды?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('➖ Что не получилось / что улучшить?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  // ── БЛОК 3: График и сроки ────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 3: График и сроки');

  form.addParagraphTextItem()
    .setTitle('➕ Что прошло хорошо по графику?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('➖ Что не получилось / что улучшить?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  // ── БЛОК 4: Организация и подготовка ──────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 4: Организация и подготовка');

  form.addParagraphTextItem()
    .setTitle('➕ Что прошло хорошо в организации?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('➖ Что не получилось / что улучшить?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  // ── БЛОК 5: Привлечение участников ────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 5: Привлечение участников');

  form.addParagraphTextItem()
    .setTitle('➕ Что сработало в привлечении маляров?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('➖ Что не получилось / что улучшить?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  // ── БЛОК 6: Питание и комфорт ─────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 6: Питание и комфорт');

  form.addParagraphTextItem()
    .setTitle('➕ Что было хорошо?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('➖ Что не получилось / что улучшить?')
    .setHelpText('Напишите минимум 5 пунктов, каждый с новой строки')
    .setRequired(true);

  // ── БЛОК 7: Итоги ─────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('БЛОК 7: Итоги');

  form.addScaleItem()
    .setTitle('Общая оценка мероприятия')
    .setBounds(1, 10)
    .setLabels('1 — очень плохо', '10 — отлично')
    .setRequired(true);

  // ── Вывод ссылок в журнал ─────────────────────────────────────────────────
  Logger.log('✅ Форма создана!');
  Logger.log('Редактировать: ' + form.getEditUrl());
  Logger.log('Заполнить:     ' + form.getPublishedUrl());
}
