/* Web Tasarımının Temelleri (CSS & JavaScript) — Veri Ad Alanı */
(function (global) {
  'use strict';

  var STUDY_DATA = {
    meta: {
      cssTotalPages: 131,
      jsTotalPages: 45,
      cssSource: '2_CSS_15_11_2024.pdf',
      jsSource: '3_Js_15_12_2025.pdf (s. 1–45)'
    },
    css: [],
    js: [],
    quizzes: {
      css: [],
      js: []
    },
    flashcards: {
      css: [],
      js: []
    }
  };

  function registerTopics(course, topics) {
    if (!Array.isArray(STUDY_DATA[course])) {
      throw new Error('Geçersiz ders adı: ' + course);
    }
    if (!Array.isArray(topics)) {
      throw new Error('Konu listesi dizi olmalıdır: ' + course);
    }
    for (var i = 0; i < topics.length; i++) {
      var topic = topics[i];
      if (course === 'js' && (topic.pageStart > 45 || topic.pageEnd > 45)) {
        throw new Error('JS sayfa sınırı aşıldı (maks 45): ' + topic.id);
      }
      STUDY_DATA[course].push(topic);
    }
  }

  function registerPractice(course, quizItems, cardItems) {
    if (!Array.isArray(STUDY_DATA.quizzes[course])) {
      throw new Error('Geçersiz quiz dersi: ' + course);
    }
    if (Array.isArray(quizItems)) {
      for (var i = 0; i < quizItems.length; i++) {
        if (course === 'js' && quizItems[i].page > 45) {
          throw new Error('JS quiz sayfa sınırı aşıldı: ' + quizItems[i].id);
        }
        STUDY_DATA.quizzes[course].push(quizItems[i]);
      }
    }
    if (Array.isArray(cardItems)) {
      for (var j = 0; j < cardItems.length; j++) {
        if (course === 'js' && cardItems[j].page > 45) {
          throw new Error('JS flashcard sayfa sınırı aşıldı: ' + cardItems[j].id);
        }
        STUDY_DATA.flashcards[course].push(cardItems[j]);
      }
    }
  }

  global.STUDY_DATA = STUDY_DATA;
  global.registerTopics = registerTopics;
  global.registerPractice = registerPractice;
})(typeof window !== 'undefined' ? window : globalThis);
