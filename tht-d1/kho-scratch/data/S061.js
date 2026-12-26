makeLesson("S061", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giọt",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "say",
        "Chờ giọt"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Giọt",
        1
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Giọt"
          ],
          1
        ],
        [
          [
            "send",
            "Nở"
          ]
        ],
        [
          [
            "say",
            "Chưa đủ"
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
        "Chưa phải giọt"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nở"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Hoa hé"
      ]
    ]
  ],
  "vars": [
    "Giọt"
  ],
  "lists": {},
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "wear",
        "Một"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "wear": 2,
    "Giọt": 2,
    "startX": -20,
    "say": "Hoa hé"
  },
  "hint": "Giữ dáng cũ:Đổi dáng Mầm từ Hai về Một.",
  "positions": [
    [
      -20,
      -30
    ],
    [
      110,
      50
    ],
    [
      -110,
      70
    ],
    [
      60,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    80,
    80
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 2,
    "taps": 1,
    "guide": "Chạm giọt nước. Lần đầu chưa phải giọt cuối. Chạm lần nữa thì mầm đổi dáng và hoa hé. Chạm mầm thì chưa phải giọt.",
    "call": "Hoa hé dưới nắng",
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
          }
        ],
        "expect": {
          "wear": 2,
          "Giọt": 2,
          "startX": -20,
          "say": "Hoa hé"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "wear": 1,
          "Giọt": 1,
          "startX": -20,
          "say": "Chưa đủ"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "wear": 1,
          "Giọt": 0,
          "startX": -20,
          "say": "Chưa phải giọt"
        }
      }
    ]
  }
});
