makeLesson("S364", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Nụ",
        0
      ],
      [
        "set",
        "Luống",
        0
      ],
      [
        "reset"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "timer"
          ],
          60
        ],
        [
          [
            "add",
            "Nụ",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Nụ"
              ],
              3
            ],
            [
              [
                "add",
                "Luống",
                1
              ],
              [
                "set",
                "Nụ",
                0
              ],
              [
                "wear",
                "Hai"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nụ",
    "Luống"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Nụ"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nụ": 0,
    "Luống": 1,
    "thirdWear": 2
  },
  "hint": "Luống lớn: Thử mỗi luống 4 nụ.",
  "positions": [
    [
      -150,
      -95
    ],
    [
      150,
      -95
    ],
    [
      0,
      15
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    29,
    90
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Mỗi lần bấm Hoa tưới một nụ. Đủ 3 nụ thì hoàn thành một luống, chuyển sang luống mới. Vườn chỉ nhận tưới trong 60 giây kể từ cờ xanh; hết phút xem số luống nở. Không cần âm thanh.",
    "call": "Đếm luống nở trọn trước chuông",
    "alt": 4,
    "gestures": [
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
            "actor": 2
          }
        ],
        "expect": {
          "Nụ": 0,
          "Luống": 1,
          "thirdWear": 2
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
          }
        ],
        "expect": {
          "Nụ": 2,
          "Luống": 0,
          "thirdWear": 1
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
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nụ": 1,
          "Luống": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 60.2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Nụ": 1,
          "Luống": 0
        }
      }
    ]
  }
});
