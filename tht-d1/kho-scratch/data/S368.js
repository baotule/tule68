makeLesson("S368", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Chọn",
        1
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
        "set",
        "Chọn",
        [
          "-",
          3,
          [
            "var",
            "Chọn"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "size",
        40
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Thử"
      ]
    ],
    [
      3,
      [
        "receive",
        "Thử"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          2
        ],
        [
          [
            "grow",
            25
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chọn": 2,
    "fourthSize": 65
  },
  "hint": "Phòng lớn:Thử tăng 20% mỗi lần.",
  "positions": [
    [
      -150,
      -110
    ],
    [
      0,
      0
    ],
    [
      110,
      -105
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    24,
    100,
    40
  ],
  "layers": [
    4,
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm công tắc đổi giữa 1 (sai) và 2 (đúng). Bạn nhỏ kiểm tra; công tắc đúng làm vòng sáng Đèn rộng thêm 25%, sai thì không đổi. Cờ xanh thu vòng sáng. Thử nhiều lần để soi cả phòng.",
    "call": "Hành lang cuối sáng toàn bộ",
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
          "Chọn": 2,
          "fourthSize": 65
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
          "Chọn": 1,
          "fourthSize": 40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chọn": 1,
          "fourthSize": 90
        }
      }
    ]
  }
});
