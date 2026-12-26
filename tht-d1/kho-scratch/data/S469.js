makeLesson("S469", {
  "scripts": [
    [
      2,
      [
        "flag"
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
        "nextCostume"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "ofX",
            "costume #",
            "Vé tuyến"
          ],
          2
        ],
        [
          [
            "send",
            "Mở"
          ]
        ],
        [
          [
            "send",
            "Đóng"
          ],
          [
            "say",
            "Tìm tuyến B"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Mở"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "receive",
        "Đóng"
      ],
      [
        "wear",
        "Một"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "ofX",
          "costume #",
          "Vé tuyến"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdWear": 2,
    "fourthWear": 2
  },
  "hint": "Tuyến C:Đổi mã xe thành 3.",
  "positions": [
    [
      -150,
      -110
    ],
    [
      145,
      -40
    ],
    [
      0,
      55
    ],
    [
      145,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    30,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Xe tuyến B. Chạm vé để đổi A/B/C, bấm Xe: vé B thì tín hiệu cửa MỞ, hai vé khác thì ĐÓNG và xe nhắc tuyến B.",
    "call": "Đọc tên tuyến cần tìm nếu nhầm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdWear": 2,
          "fourthWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdWear": 1,
          "fourthWear": 1,
          "say": "Tìm tuyến B"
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
            "actor": 1
          }
        ],
        "expect": {
          "thirdWear": 3,
          "fourthWear": 1,
          "say": "Tìm tuyến B"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdWear": 3,
          "fourthWear": 1,
          "say": "Tìm tuyến B"
        }
      }
    ]
  }
});
