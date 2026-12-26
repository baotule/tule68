makeLesson("S424", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Nắng",
        0
      ],
      [
        "set",
        "Nước",
        0
      ],
      [
        "size",
        30
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Nắng",
        1
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Nước",
        1
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "và",
          [
            "=",
            [
              "var",
              "Nắng"
            ],
            1
          ],
          [
            "=",
            [
              "var",
              "Nước"
            ],
            1
          ]
        ],
        [
          [
            "grow",
            15
          ],
          [
            "set",
            "Nắng",
            0
          ],
          [
            "set",
            "Nước",
            0
          ],
          [
            "say",
            "Đủ nắng nước"
          ]
        ],
        [
          [
            "say",
            "Còn thiếu"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nắng",
    "Nước"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "hoặc",
        [
          "=",
          [
            "var",
            "Nắng"
          ],
          1
        ],
        [
          "=",
          [
            "var",
            "Nước"
          ],
          1
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nắng": 0,
    "Nước": 0,
    "size": 45,
    "say": "Đủ nắng nước"
  },
  "hint": "Cây cần hai giọt:Thử dùng lượng nước 2.",
  "positions": [
    [
      0,
      -40
    ],
    [
      -145,
      65
    ],
    [
      145,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    27,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm Mặt Trời để cấp nắng, chạm Giọt để cấp nước. Bấm Mầm cây: chỉ khi đủ cả hai thì cao thêm 15% và dùng hết phần đã cấp. Nếu thiếu, xem hai biến Nắng/Nước để biết cần bổ sung gì.",
    "call": "Hiện yếu tố đang thiếu của cây",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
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
          "Nắng": 0,
          "Nước": 0,
          "size": 45,
          "say": "Đủ nắng nước"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Nắng": 1,
          "Nước": 0,
          "size": 30,
          "say": "Còn thiếu"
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
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Nắng": 0,
          "Nước": 0,
          "size": 45,
          "say": "Đủ nắng nước"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Nắng": 0,
          "Nước": 0,
          "size": 60
        }
      }
    ]
  }
});
