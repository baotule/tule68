makeLesson("S476", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Chục",
        4
      ],
      [
        "set",
        "Đơn",
        0
      ],
      [
        "set",
        "Gốc",
        40
      ],
      [
        "set",
        "Đảo",
        0
      ],
      [
        "set",
        "So",
        "Chưa đảo"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Đơn",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Đơn"
            ],
            1
          ],
          8
        ]
      ],
      [
        "set",
        "Gốc",
        [
          "+",
          [
            "×",
            10,
            [
              "var",
              "Chục"
            ]
          ],
          [
            "var",
            "Đơn"
          ]
        ]
      ],
      [
        "set",
        "So",
        "Chưa đảo"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Đảo",
        [
          "+",
          [
            "×",
            10,
            [
              "var",
              "Đơn"
            ]
          ],
          [
            "var",
            "Chục"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đảo"
          ],
          [
            "var",
            "Gốc"
          ]
        ],
        [
          [
            "set",
            "So",
            "Lớn"
          ]
        ],
        [
          [
            "set",
            "So",
            "Nhỏ"
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đảo"
          ],
          [
            "var",
            "Gốc"
          ]
        ],
        [
          [
            "set",
            "So",
            "Bằng"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Số mới ",
          [
            "var",
            "Đảo"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chục",
    "Đơn",
    "Gốc",
    "Đảo",
    "So"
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
        "Đảo",
        [
          "var",
          "Gốc"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gốc": 40,
    "Đảo": 4,
    "So": "Nhỏ"
  },
  "hint": "Đảo số lớn:Đặt Đơn ban đầu là 7, so với 47.",
  "positions": [
    [
      -100,
      0
    ],
    [
      125,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    85,
    33
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ để đổi số gốc 40 đến 47; Rô-bốt đảo hàng chục và đơn vị. Số mới có thể chỉ một chữ số. So số mới lớn hơn hay nhỏ hơn số gốc. Không đổi biến gốc khi đảo.",
    "call": "So giá trị số mới với số ban đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 40,
          "Đảo": 4,
          "So": "Nhỏ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 41,
          "Đảo": 14,
          "So": "Nhỏ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 44,
          "Đảo": 44,
          "So": "Bằng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 47,
          "Đảo": 74,
          "So": "Lớn"
        }
      }
    ]
  }
});
