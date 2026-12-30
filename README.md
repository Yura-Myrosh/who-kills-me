# Who Kills Me / Хто мене вбиває

A Deadlock HUD mod. It adds a whole-match summary to the game's own damage report: who hurts you most across all your deaths, and with what.

Мод інтерфейсу для Deadlock. Додає до звіту про шкоду підсумок за весь матч: хто завдає вам найбільше шкоди в усіх ваших смертях і чим саме.

| After the 1st death / Після 1-ї смерті | After the 2nd death / Після 2-ї смерті |
|---|---|
| ![First death](images/death-1.png) | ![Second death](images/death-2.png) |

*Real match, Ukrainian client; the text on the screenshots was translated into English afterwards. / Справжній матч в українському клієнті; текст на знімках потім перекладено англійською.*

**Status:** checked in real matches. In one of them, over four deaths, the summary added up to the report's own totals. The split of sources hidden from the short report is an estimate: in one death about 40 of 243 hidden damage went to the wrong enemy.

**Стан:** перевірено в справжніх матчах. В одному з них за чотири смерті підсумок збігся із загальною шкодою у звіті. Поділ джерел, прихованих у стислому звіті, є оцінкою: в одній смерті близько 40 із 243 прихованої шкоди потрапило не тому ворогу.

## English

**What it shows**
- Damage and share for up to six enemies, in how many of your deaths they took part, and how often they landed the killing blow.
- Weapon and ability split for each enemy and for all heroes together.
- Damage from Guardians and troopers, listed separately.

**Install**
1. Download `who_kills_me_0.5.vpk` from [Releases](https://github.com/Yura-Myrosh/who-kills-me/releases).
2. In Deadlock Mod Manager choose **Add mods → Add Local Mod**, pick the file and enable it.
3. Start the game with **Launch modded**.

**Good to know**
- The mod only reads the damage report the game already shows you. It counts damage from your deaths, not from fights you survived.
- The short report lists six sources. The rest is estimated from the per-hero bars. Press **Show more** after a death to get exact numbers.
- If the owner of an item cannot be determined, the item is listed separately.
- The interface is in Ukrainian or English.
- It replaces `hud_damage_report`, so it conflicts with mods that change the same file. A game update may break it.

**New in 0.5:** hidden sources are shared more accurately, and the full list replaces the estimate even when it is opened after respawning.

## Українською

**Що показує**
- Шкоду й частку до шести ворогів, у скількох ваших смертях вони брали участь і скільки разів добили.
- Частку зброї та здібностей для кожного ворога і для всіх героїв разом.
- Шкоду від Вартових і вояк окремим рядком.

**Встановлення**
1. Завантажте `who_kills_me_0.5.vpk` з розділу [Releases](https://github.com/Yura-Myrosh/who-kills-me/releases).
2. У Deadlock Mod Manager виберіть **Add mods → Add Local Mod**, вкажіть файл і ввімкніть мод.
3. Запустіть гру через **Launch modded**.

**Варто знати**
- Мод лише читає звіт про шкоду, який гра й так вам показує. Він рахує шкоду з ваших смертей, а не з боїв, які ви пережили.
- У стислому звіті є лише шість джерел. Решту мод оцінює за смужками героїв. Щоб отримати точні числа, натисніть після смерті **«Показати більше»**.
- Якщо власника предмета визначити не вдалося, предмет показано окремо.
- Інтерфейс українською або англійською.
- Мод замінює `hud_damage_report`, тому конфліктує з модами, що змінюють той самий файл. Оновлення гри може його зламати.

**Нове у 0.5:** точніший поділ прихованих джерел, а повний список замінює оцінку, навіть якщо відкрити його після відродження.

---

Unofficial fan mod, not affiliated with Valve. / Неофіційний фанатський мод, не пов'язаний із Valve.
