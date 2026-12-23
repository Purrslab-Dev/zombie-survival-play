# 게임용 지도 자료 / Map data

`tools/build_world.py`가 [Overture Maps Foundation](https://overturemaps.org) 공개 자료(배포본 2026-12-16.0)를 게임용 1km 조각으로 변환한 파일입니다. 상호명과 상표는 들어 있지 않습니다. 손으로 고치지 마세요.

**이 폴더의 지도 자료는 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)으로 제공합니다.** 게임의 코드와 그림에는 적용되지 않습니다.
The map data in this folder is made available under the Open Database License (ODbL) 1.0. This does not cover the game itself.

© OpenStreetMap contributors, Overture Maps Foundation

| 내용 | 제공처 | 라이선스 |
| :--- | :--- | :--- |
| 건물, 도로, 철도, 물, 공원, 토지 용도 | © OpenStreetMap contributors | ODbL 1.0 |
| OSM에 없는 건물 (동아시아) | Qian Shi, et al. *A First High-quality Vector Data of Buildings in East Asian Countries Based on a Comprehensive Large-scale Mapping Framework*. Zenodo, 2023. [doi:10.5281/zenodo.8174931](https://doi.org/10.5281/zenodo.8174931) | CC BY 4.0 (변환함 / modified) |
| 건물 용도를 정하는 데 쓴 시설 위치 | Meta, Microsoft, PinMeTo, Uberall, DAC, OpenTravel, Overture | CDLA Permissive 2.0 |
| 〃 | Foursquare (Copyright 2024 Foursquare Labs, Inc.) | Apache 2.0 |
| 〃 | AllThePlaces | CC0 1.0 |

- `regions.json`: 고를 수 있는 지역
- `<지역>/index.json.gz`: 지역 고르기 화면이 읽는 전체 지도
- `<지역>/tiles/x_y.json.gz`: 1km 조각 (건물, 도로, 물, 공원)
