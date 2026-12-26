makeLesson("S465", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ đến",
        420
      ],
      [
        "set",
        "Chuẩn bị",
        40
      ],
      [
        "set",
        "Thức",
        380
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Giờ đến",
        [
          "+",
          420,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Giờ đến"
              ],
              390
            ],
            90
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Thức",
        [
          "-",
          [
            "var",
            "Giờ đến"
          ],
          [
            "var",
            "Chuẩn bị"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Thức phút ",
          [
            "var",
            "Thức"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ đến",
    "Thức",
    "Chuẩn bị"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Thức",
        [
          "+",
          [
            "var",
            "Giờ đến"
          ],
          [
            "var",
            "Chuẩn bị"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ đến": 450,
    "Thức": 410
  },
  "hint": "Đi bộ lâu hơn:Tăng tổng chuẩn bị lên 50 phút.",
  "positions": [
    [
      -115,
      0
    ],
    [
      110,
      -75
    ],
    [
      150,
      75
    ]
  ],
  "upright": true,
  "sizes": [
    42,
    27,
    40
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Trường vào lúc 420, 450 hoặc 480 phút kể từ nửa đêm (7:00, 7:30, 8:00). Bấm trường đổi giờ. Bạn nhỏ cần 25 phút chuẩn bị và 15 phút đi bộ. Bấm Đồng hồ để tính lúc thức dậy (phút kể từ nửa đêm).",
    "call": "Đồng hồ chỉ giờ phải thức dậy",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ đến": 450,
          "Thức": 410
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ đến": 420,
          "Thức": 380
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ đến": 480,
          "Thức": 440
        }
      }
    ]
  }
});
