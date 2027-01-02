# Who Kills Me / Хто мене вбиває

A Deadlock HUD mod. It adds a whole-match summary to the game's own damage report: who hurts you most across all your deaths, and with what.

Мод інтерфейсу для Deadlock. Додає до звіту про шкоду підсумок за весь матч: хто завдає вам найбільше шкоди в усіх ваших смертях і чим саме.

| Next to the map / Біля мапи | Left side / Ліворуч | Under the report / Під звітом |
|---|---|---|
| ![Next to the map](images/place-next-to-map.png) | ![Left side of the screen](images/place-left.png) | ![Under the report](images/place-under-report.png) |

**Status:** a test build of 0.7.0 was checked in a real match with five deaths. For the deaths that could be compared, the numbers matched the game's own report. One of the five deaths had no report, and the mod says so. The split of sources hidden from the short report is an estimate: in one death in version 0.5, about 40 of 243 hidden damage went to the wrong enemy.

**Стан:** пробну збірку 0.7.0 перевірено в справжньому матчі з п'ятьма смертями. Для смертей, які вдалося порівняти, числа збіглися зі звітом самої гри. Одна з п'яти смертей лишилася без звіту, і мод про це пише. Поділ джерел, прихованих у стислому звіті, є оцінкою: в одній смерті у версії 0.5 близько 40 із 243 прихованої шкоди потрапило не тому ворогу.

## English

**What it shows**
- Damage and share for up to six enemies, in how many of your deaths they took part, and how often they landed the killing blow.
- Weapon and ability split for each enemy and for all heroes together.
- Damage from Guardians and troopers, listed separately.

**Install**
1. Download `who_kills_me_0.7.0.vpk` from [Releases](https://github.com/Yura-Myrosh/who-kills-me/releases).
2. In Deadlock Mod Manager choose **Add mods → Add Local Mod**, pick the file and enable it.
3. Start the game with **Launch modded**.

**Good to know**
- The mod only reads the damage report the game already shows you. It counts damage from your deaths, not from fights you survived.
- The short report lists six sources. The rest is estimated from the per-hero bars. Press **Show more** after a death to get exact numbers.
- If the owner of an item cannot be determined, the item is listed separately.
- The interface is in Ukrainian or English.
- It replaces `hud_damage_report`, so it conflicts with mods that change the same file. A game update may break it.

**New in 0.7.0**
- The summary no longer covers the minimap. It now appears next to the map.
- The arrow button in the corner of the summary moves it to another place: next to the map, on the left side of the screen, or under the report as before. To press it, hold Tab while you are dead.
- The choice is not saved: after the game is restarted, the summary is next to the map again.

**New in 0.6.2**
- The source has been rewritten to be easier to read.
- The "Not heroes and other" line now always updates when the full list is opened.
- Hero effects with a translated name are no longer also counted as trooper damage when hidden damage is estimated.

**New in 0.6**
- The death count comes from the game's own counter. Deaths that had no report are listed on a separate line, and their damage is not counted.
- Damage you deal to yourself is shown as "You to yourself" and no longer looks like an enemy.
- Some ability effects that were listed under "Not heroes and other" now go to the hero who caused them, for example Solomon's bishop squares.
- More items are matched to their owners, and an item with an unknown owner no longer stops hidden damage from being shared.

## Українською

**Що показує**
- Шкоду й частку до шести ворогів, у скількох ваших смертях вони брали участь і скільки разів добили.
- Частку зброї та здібностей для кожного ворога і для всіх героїв разом.
- Шкоду від Вартових і вояк окремим рядком.

**Встановлення**
1. Завантажте `who_kills_me_0.7.0.vpk` з розділу [Releases](https://github.com/Yura-Myrosh/who-kills-me/releases).
2. У Deadlock Mod Manager виберіть **Add mods → Add Local Mod**, вкажіть файл і ввімкніть мод.
3. Запустіть гру через **Launch modded**.

**Варто знати**
- Мод лише читає звіт про шкоду, який гра й так вам показує. Він рахує шкоду з ваших смертей, а не з боїв, які ви пережили.
- У стислому звіті є лише шість джерел. Решту мод оцінює за смужками героїв. Щоб отримати точні числа, натисніть після смерті **«Показати більше»**.
- Якщо власника предмета визначити не вдалося, предмет показано окремо.
- Інтерфейс українською або англійською.
- Мод замінює `hud_damage_report`, тому конфліктує з модами, що змінюють той самий файл. Оновлення гри може його зламати.

**Нове у 0.7.0**
- Підсумок більше не закриває мапу. Тепер він з'являється поруч із нею.
- Кнопка зі стрілками в кутку підсумку переносить його на інше місце: біля мапи, ліворуч на екрані або під звітом, як раніше. Щоб натиснути її, затисніть Tab, поки ви мертві.
- Вибір не зберігається: після перезапуску гри підсумок знову буде біля мапи.

**Нове у 0.6.2**
- Код переписано, щоб його було легше читати.
- Рядок «Не герої та інше» тепер завжди оновлюється, коли відкрити повний список.
- Ефекти героїв із перекладеною назвою більше не рахуються ще й як шкода від вояк під час оцінки прихованої шкоди.

**Нове у 0.6**
- Кількість смертей мод бере з лічильника самої гри. Смерті без звіту показано окремим рядком, а їхню шкоду не враховано.
- Шкоду, якої ви завдали собі, показано як «Ви самі собі», і вона більше не схожа на ворога.
- Деякі ефекти здібностей, що потрапляли до «Не герої та інше», тепер зараховуються своєму герою, наприклад квадрати слона Соломона.
- Мод знаходить власників більшої кількості предметів, а предмет із невідомим власником більше не зупиняє поділ прихованої шкоди.

---

Unofficial fan mod, not affiliated with Valve. / Неофіційний фанатський мод, не пов'язаний із Valve.
