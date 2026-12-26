makeLesson("S412", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trọn",
        0
      ],
      [
        "set",
        "Còn",
        10
      ],
      [
        "go",
        -117.5,
        -20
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
          ">",
          [
            "var",
            "Còn"
          ],
          2
        ],
        [
          [
            "add",
            "Trọn",
            1
          ],
          [
            "add",
            "Còn",
            -3
          ],
          [
            "dx",
            45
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
        "say",
        "Bàn 10"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        "Gang 3"
      ]
    ]
  ],
  "vars": [
    "Trọn",
    "Còn"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Còn",
        -2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trọn": 3,
    "Còn": 1,
    "thirdX": 17.5
  },
  "hint": "Bớt sai độ dài:Đổi Còn trừ 3 thành trừ 2.",
  "positions": [
    [
      -100,
      95
    ],
    [
      100,
      95
    ],
    [
      -117.5,
      -20
    ],
    [
      -20,
      -50
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    32,
    46.875,
    125
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bàn dài 10 đơn vị. Bấm Thước (một gang dài 3) để đặt thêm một gang liền cạnh bàn. Mỗi lần thước dịch 45 pixel, số gang trọn tăng 1, phần còn giảm 3. Khi còn ít hơn 3 thì không đặt thêm. Cờ xanh đo lại.",
    "call": "Ghi số gang trọn và phần ngắn hơn",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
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
          "Trọn": 3,
          "Còn": 1,
          "thirdX": 17.5
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Trọn": 2,
          "Còn": 4,
          "thirdX": -27.5
        }
      },
      {
        "kind": "clicks",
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
          "Trọn": 3,
          "Còn": 1,
          "thirdX": 17.5
        }
      }
    ]
  }
});
