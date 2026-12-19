/** Запечённые миры (опционально). Если пусто — игра генерирует ландшафт сама. */
window.WORLDS = window.WORLDS || {
  plains: [],
  winter: [],
  desert: []
};
/* Формат элемента:
{
  id: 'plains-1',
  seed: 12345,
  png: 'data:image/png;base64,...'  // N×N, R=высота, G=unused, B=лес
  af: [{x,z,h,y}],
  towns: [{x,z,r,y}],
  lakes: [{x,z,r,y}]
}
N в игре сейчас 384. PNG должен быть 384×384.
*/
