makeLesson("S418", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đã1",
        0
      ],
      [
        "set",
        "Đã2",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Bỏ phiếu"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đã1"
          ],
          0
        ],
        [
          [
            "set",
            "Đã1",
            1
          ],
          [
            "push",
            1,
            "Dãy"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Đã2"
          ],
          0
        ],
        [
          [
            "set",
            "Đã2",
            1
          ],
          [
            "push",
            2,
            "Dãy"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "length",
            "Dãy"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa đủ"
          ]
        ],
        [
          [
            "set",
            "Số",
            [
              "length",
              "Dãy"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Số"
              ],
              2
            ],
            [
              [
                "wear",
                "Hai"
              ],
              [
                "say",
                "Niêm"
              ]
            ],
            [
              [
                "say",
                "Thừa"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Đã1",
    "Đã2",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đã1",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 0,
    "Đã1": 1,
    "Đã2": 1,
    "Số": 2,
    "list": "1,2",
    "say": "Niêm",
    "x": -50,
    "startX": -50
  },
  "hint": "Lá thứ hai:Đổi dấu đã bỏ thành chưa bỏ.",
  "positions": [
    [
      -50,
      10
    ],
    [
      50,
      10
    ],
    [
      0,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    55
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ và Bạn đồng hành, mỗi người một lá. Bấm lại người đã bỏ thì lá không vào hòm. Rồi bấm Hòm. Đủ hai lá thì niêm. Một lá thì thừa. Chưa bấm ai thì được nhắc.",
    "call": "Hòm niêm phong sau lượt xác nhận",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khóa": 0,
          "Đã1": 1,
          "Đã2": 1,
          "Số": 2,
          "list": "1,2",
          "say": "Niêm",
          "x": -50,
          "startX": -50
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khóa": 0,
          "Đã1": 0,
          "Đã2": 1,
          "Số": 1,
          "list": "2",
          "say": "Thừa",
          "x": -50,
          "startX": -50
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
          "Khóa": 0,
          "Đã1": 0,
          "Đã2": 0,
          "Số": 0,
          "list": "",
          "say": "Chưa đủ",
          "x": -50,
          "startX": -50
        }
      }
    ]
  }
});
